"use client";

import { UserButton, useAuth, useUser } from "@clerk/nextjs";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ADMIN_RESOURCES } from "@/lib/adminResources";
import { requestApi } from "@/lib/adminApi";
import styles from "./page.module.css";

function getRecordTitle(record) {
  return (
    record.titulo ||
    record.nome ||
    record.enunciado ||
    record.figuraMarcante ||
    record.categoria ||
    `Registro ${record.id}`
  );
}

function getInitialForm(resource, record) {
  return Object.fromEntries(
    resource.fields.map((field) => {
      const value = record?.[field.name];

      if (field.type === "json") {
        const jsonValue = value ?? record?.alternativa ?? [];
        return [field.name, JSON.stringify(jsonValue, null, 2)];
      }
      if (field.type === "datetime-local" && value) {
        const date = new Date(value);
        date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
        return [field.name, date.toISOString().slice(0, 16)];
      }
      return [field.name, value == null ? "" : String(value)];
    }),
  );
}

function buildPayload(resource, form) {
  return Object.fromEntries(
    resource.fields.flatMap((field) => {
      const value = form[field.name];

      if (value === "" && field.optional) {
        return field.type === "datetime-local" ? [] : [[field.name, null]];
      }
      if (field.type === "number") {
        return [[field.name, Number(value)]];
      }
      if (field.type === "json") {
        let parsed;
        try {
          parsed = JSON.parse(value);
        } catch {
          throw new Error(`O campo "${field.label}" precisa conter um JSON válido.`);
        }
        return [[field.name, parsed]];
      }
      return [[field.name, value]];
    }),
  );
}

export default function DashboardPage() {
  const { getToken, isLoaded: authLoaded } = useAuth();
  const { isLoaded: userLoaded, user } = useUser();
  const [selectedKey, setSelectedKey] = useState(ADMIN_RESOURCES[0].key);
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const resource = useMemo(
    () => ADMIN_RESOURCES.find((item) => item.key === selectedKey),
    [selectedKey],
  );
  const isAdmin = user?.publicMetadata?.role === "admin";

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await requestApi({ path: `${resource.endpoint}/` });
      setRecords(Array.isArray(response?.data) ? response.data : []);
    } catch (requestError) {
      setError(requestError.message);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  }, [resource.endpoint]);

  useEffect(() => {
    if (userLoaded && isAdmin) {
      loadRecords();
    }
  }, [loadRecords, userLoaded, isAdmin]);

  function startCreate() {
    setEditingId(null);
    setForm(getInitialForm(resource));
    setError("");
    setNotice("");
  }

  function startEdit(record) {
    setEditingId(record.id);
    setForm(getInitialForm(resource, record));
    setError("");
    setNotice("");
  }

  function itemPath(record) {
    if (resource.key === "dicas") {
      return `${resource.endpoint}/${encodeURIComponent(record.tipo)}/${record.id}`;
    }
    return `${resource.endpoint}/${record.id}`;
  }

  async function saveRecord(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    try {
      const token = await getToken();
      const body = buildPayload(resource, form);
      const path =
        editingId === null
          ? `${resource.endpoint}/criar`
          : itemPath({ id: editingId, tipo: form.tipo });

      await requestApi({
        path,
        method: editingId === null ? "POST" : "PUT",
        token,
        body,
      });
      setNotice(editingId === null ? "Registro criado." : "Registro atualizado.");
      setEditingId(null);
      setForm({});
      await loadRecords();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteRecord(record) {
    if (!window.confirm(`Excluir "${getRecordTitle(record)}"? Esta ação não pode ser desfeita.`)) {
      return;
    }

    setError("");
    setNotice("");

    try {
      const token = await getToken();
      await requestApi({ path: itemPath(record), method: "DELETE", token });
      setNotice("Registro excluído.");
      if (editingId === record.id) {
        setEditingId(null);
        setForm({});
      }
      await loadRecords();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  if (!authLoaded || !userLoaded) {
    return <main className={styles.state}>Carregando sessão...</main>;
  }

  if (!isAdmin) {
    return (
      <main className={styles.state}>
        <h1>Acesso restrito</h1>
        <p>Somente administradores podem gerenciar o conteúdo.</p>
        <a href="/">Voltar ao início</a>
      </main>
    );
  }

  return (
    <main className={styles.dashboard}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Portal de História</p>
          <h1>Painel administrativo</h1>
          <p>Crie, edite e exclua registros. Essas ações são exclusivas para administradores.</p>
        </div>
        <UserButton />
      </header>

      <nav className={styles.tabs} aria-label="Coleções">
        {ADMIN_RESOURCES.map((item) => (
          <button
            className={item.key === selectedKey ? styles.activeTab : styles.tab}
            key={item.key}
            onClick={() => {
              setSelectedKey(item.key);
              setEditingId(null);
              setForm({});
              setNotice("");
              setError("");
            }}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className={styles.content}>
        <section className={styles.listPanel}>
          <div className={styles.panelHeading}>
            <div>
              <h2>{resource.label}</h2>
              <p>{records.length} registro(s)</p>
            </div>
            <button className={styles.primaryButton} onClick={startCreate} type="button">
              Criar novo
            </button>
          </div>

          {loading ? (
            <p className={styles.empty}>Carregando registros...</p>
          ) : records.length === 0 ? (
            <p className={styles.empty}>Nenhum registro encontrado.</p>
          ) : (
            <ul className={styles.recordList}>
              {records.map((record) => (
                <li className={styles.record} key={`${record.tipo || ""}-${record.id}`}>
                  <div className={styles.recordInfo}>
                    <strong>{getRecordTitle(record)}</strong>
                    <span>
                      ID {record.id}
                      {record.tipo ? ` · ${record.tipo}` : ""}
                    </span>
                  </div>
                  <div className={styles.actions}>
                    <button
                      className={styles.secondaryButton}
                      onClick={() => startEdit(record)}
                      type="button"
                    >
                      Editar
                    </button>
                    <button
                      className={styles.dangerButton}
                      onClick={() => deleteRecord(record)}
                      type="button"
                    >
                      Excluir
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={styles.formPanel}>
          <h2>{editingId === null ? "Novo registro" : `Editar registro ${editingId}`}</h2>
          <form onSubmit={saveRecord}>
            {resource.fields.map((field) => (
              <label
                className={styles.field}
                htmlFor={`field-${field.name}`}
                key={field.name}
              >
                <span>{field.label}</span>
                {field.type === "textarea" || field.type === "json" ? (
                  <textarea
                    id={`field-${field.name}`}
                    required={field.required}
                    rows={field.type === "json" ? 9 : 4}
                    value={form[field.name] ?? ""}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, [field.name]: event.target.value }))
                    }
                  />
                ) : field.type === "select" ? (
                  <select
                    id={`field-${field.name}`}
                    required={field.required}
                    value={form[field.name] ?? ""}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, [field.name]: event.target.value }))
                    }
                  >
                    <option value="">Selecione</option>
                    {field.options.map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={`field-${field.name}`}
                    required={field.required}
                    type={field.type || "text"}
                    value={form[field.name] ?? ""}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, [field.name]: event.target.value }))
                    }
                  />
                )}
              </label>
            ))}

            {error && <p className={styles.error} role="alert">{error}</p>}
            {notice && <p className={styles.notice} role="status">{notice}</p>}

            <div className={styles.formActions}>
              <button className={styles.primaryButton} disabled={saving} type="submit">
                {saving ? "Salvando..." : editingId === null ? "Criar registro" : "Salvar edição"}
              </button>
              {editingId !== null && (
                <button
                  className={styles.secondaryButton}
                  onClick={() => {
                    setEditingId(null);
                    setForm({});
                  }}
                  type="button"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
