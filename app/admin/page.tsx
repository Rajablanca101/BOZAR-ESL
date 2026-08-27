"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { eslWords, Word } from "../data/words";
import { expressionSections, ExpressionSection } from "../data/expressionsData";
import { phrasalVerbs, PhrasalVerbGroup, Phrase } from "../data/phrases";
import { diminutives, DiminutiveEntry } from "../data/diminutives";
import { homophones, HomophoneEntry } from "../data/homophones";
import { trueFalseItems, TrueFalseItem } from "../data/trueFalse";

const font = "'Myriad Pro', Arial, sans-serif";

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

const inputStyle: React.CSSProperties = {
  width: "100%",
  fontFamily: font,
  fontSize: "15px",
  background: "var(--navy)",
  border: "1px solid var(--border)",
  borderRadius: "3px",
  color: "var(--cream)",
  padding: "8px 12px",
  boxSizing: "border-box",
};

const btnStyle = (primary = false): React.CSSProperties => ({
  fontFamily: font,
  fontSize: "14px",
  padding: "8px 20px",
  background: primary ? "var(--amber)" : "transparent",
  border: primary ? "none" : "1px solid var(--border)",
  borderRadius: "3px",
  color: primary ? "#000" : "var(--text-secondary)",
  cursor: "pointer",
  fontWeight: primary ? 600 : 400,
});

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      window.location.reload();
    }
  };

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: "var(--navy)" }}>
      <form onSubmit={login} style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "6px", padding: "40px 48px", width: "340px" }}>
        <div style={{ fontFamily: font, fontSize: "22px", fontWeight: 700, color: "var(--amber)", marginBottom: "28px", letterSpacing: "0.06em" }}>Admin Login</div>
        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ width: "100%", fontFamily: font, fontSize: "15px", background: "var(--navy)", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--cream)", padding: "8px 12px", boxSizing: "border-box" }} />
        </div>
        <div style={{ marginBottom: "24px" }}>
          <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required style={{ width: "100%", fontFamily: font, fontSize: "15px", background: "var(--navy)", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--cream)", padding: "8px 12px", boxSizing: "border-box" }} />
        </div>
        {error && <div style={{ fontFamily: font, fontSize: "13px", color: "#ff7070", marginBottom: "16px" }}>{error}</div>}
        <button type="submit" disabled={loading} style={{ width: "100%", fontFamily: font, fontSize: "15px", fontWeight: 600, padding: "10px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1 }}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}

export default function AdminPage() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"words" | "expressions" | "phrases" | "diminutives" | "homophones" | "truefalse">("words");
  const [status, setStatus] = useState<string | null>(null);

  // Words state
  const [words, setWords] = useState<Word[]>(eslWords);
  const [showAddWord, setShowAddWord] = useState(false);
  const [newWord, setNewWord] = useState({ word: "", definition: "", example: "", letter: "", arabic: "" });

  // Expressions state
  const [sections, setSections] = useState<ExpressionSection[]>(expressionSections);
  const [showAddPhrase, setShowAddPhrase] = useState(false);
  const [newPhrase, setNewPhrase] = useState({ section: "", phrase: "" });

  // Phrases state
  const [phraseGroups, setPhraseGroups] = useState<PhrasalVerbGroup[]>(phrasalVerbs);
  const [showAddPhrasalPhrase, setShowAddPhrasalPhrase] = useState(false);
  const [newPhrasalPhrase, setNewPhrasalPhrase] = useState({ verb: "", phrase: "", definition: "", example: "" });

  // Diminutives state
  const [diminutivesData, setDiminutivesData] = useState<DiminutiveEntry[]>(diminutives);
  const [showAddDiminutive, setShowAddDiminutive] = useState(false);
  const [newDiminutive, setNewDiminutive] = useState({ fullName: "", nicknames: "" });

  // Homophones state
  const [homophonesData, setHomophonesData] = useState<HomophoneEntry[]>(homophones);
  const [showAddHomophone, setShowAddHomophone] = useState(false);
  const [newHomophone, setNewHomophone] = useState({ words: "", meanings: "" });

  // True/False state
  const [trueFalseData, setTrueFalseData] = useState<TrueFalseItem[]>(trueFalseItems);
  const [showAddTrueFalse, setShowAddTrueFalse] = useState(false);
  const [newTrueFalse, setNewTrueFalse] = useState({ correct: "", wrong: "", note: "" });

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUserEmail(session?.user?.email ?? null);
      setLoading(false);
    });
  }, []);

  // Load content from API on mount
  useEffect(() => {
    if (!userEmail || userEmail !== ADMIN_EMAIL) return;

    const load = async () => {
      try {
        const [wRes, eRes, pRes, dRes, hRes, tfRes] = await Promise.all([
          fetch("/api/content/words"),
          fetch("/api/content/expressions"),
          fetch("/api/content/phrases"),
          fetch("/api/content/diminutives"),
          fetch("/api/content/homophones"),
          fetch("/api/content/truefalse"),
        ]);
        const [wJson, eJson, pJson, dJson, hJson, tfJson] = await Promise.all([wRes.json(), eRes.json(), pRes.json(), dRes.json(), hRes.json(), tfRes.json()]);
        if (wJson.data) setWords(wJson.data);
        if (eJson.data) setSections(eJson.data);
        if (pJson.data) setPhraseGroups(pJson.data);
        if (dJson.data) setDiminutivesData(dJson.data);
        if (hJson.data) setHomophonesData(hJson.data);
        if (tfJson.data) setTrueFalseData(tfJson.data);
      } catch {
        // silently fall back to .ts data
      }
    };

    load();
  }, [userEmail]);

  const getToken = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    return session?.access_token;
  };

  const saveSection = async (section: string, data: unknown) => {
    const token = await getToken();
    if (!token) { setStatus("Error: not logged in"); return; }

    try {
      const res = await fetch(`/api/content/${section}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify({ data }),
      });
      if (res.ok) {
        setStatus("Changes saved");
      } else {
        setStatus("Error saving");
      }
    } catch {
      setStatus("Error saving");
    }
    setTimeout(() => setStatus(null), 3000);
  };

  const seedFromTs = async () => {
    const token = await getToken();
    if (!token) { setStatus("Not logged in"); return; }
    try {
      const res = await fetch("/api/seed", {
        method: "POST",
        headers: { "x-seed-key": ADMIN_EMAIL ?? "" },
      });
      if (res.ok) {
        setStatus("Seeded successfully! Reloading...");
        setTimeout(() => window.location.reload(), 1500);
      } else {
        setStatus("Error seeding");
      }
    } catch {
      setStatus("Error seeding");
    }
    setTimeout(() => setStatus(null), 4000);
  };

  // Words handlers
  const deleteWord = async (wordStr: string) => {
    const updated = words.filter(w => w.word !== wordStr);
    setWords(updated);
    await saveSection("words", updated);
  };

  const addWord = async () => {
    if (!newWord.word.trim()) return;
    const updated = [...words, {
      word: newWord.word.trim(),
      definition: newWord.definition.trim(),
      example: newWord.example.trim(),
      letter: newWord.letter.trim() || newWord.word.trim()[0]?.toUpperCase() || "",
      arabic: newWord.arabic.trim(),
      phonetic: "",
      partOfSpeech: "",
    }];
    setWords(updated);
    setNewWord({ word: "", definition: "", example: "", letter: "", arabic: "" });
    setShowAddWord(false);
    await saveSection("words", updated);
  };

  // Expressions handlers
  const deletePhrase = async (sectionTitle: string, phraseText: string) => {
    const updated = sections.map(s =>
      s.title === sectionTitle
        ? { ...s, phrases: s.phrases.filter(p => p.phrase !== phraseText) }
        : s
    );
    setSections(updated);
    await saveSection("expressions", updated);
  };

  const addExpression = async () => {
    if (!newPhrase.phrase.trim()) return;
    const updated = sections.map(s =>
      s.title === newPhrase.section
        ? { ...s, phrases: [...s.phrases, { phrase: newPhrase.phrase.trim() }] }
        : s
    );
    setSections(updated);
    setNewPhrase({ section: "", phrase: "" });
    setShowAddPhrase(false);
    await saveSection("expressions", updated);
  };

  // Phrases handlers
  const deletePhrasalPhrase = async (verb: string, phraseText: string) => {
    const updated = phraseGroups.map(g =>
      g.verb === verb
        ? { ...g, phrases: g.phrases.filter(p => p.phrase !== phraseText) }
        : g
    );
    setPhraseGroups(updated);
    await saveSection("phrases", updated);
  };

  // Diminutives handlers
  const deleteDiminutive = async (fullName: string) => {
    const updated = diminutivesData.filter(d => d.fullName !== fullName);
    setDiminutivesData(updated);
    await saveSection("diminutives", updated);
  };

  const addDiminutive = async () => {
    if (!newDiminutive.fullName.trim()) return;
    const updated = [...diminutivesData, { fullName: newDiminutive.fullName.trim(), nicknames: newDiminutive.nicknames.trim() }];
    setDiminutivesData(updated);
    setNewDiminutive({ fullName: "", nicknames: "" });
    setShowAddDiminutive(false);
    await saveSection("diminutives", updated);
  };

  // Homophones handlers
  const deleteHomophone = async (words: string) => {
    const updated = homophonesData.filter(h => h.words !== words);
    setHomophonesData(updated);
    await saveSection("homophones", updated);
  };

  const addHomophone = async () => {
    if (!newHomophone.words.trim()) return;
    const updated = [...homophonesData, { words: newHomophone.words.trim(), meanings: newHomophone.meanings.trim() }];
    setHomophonesData(updated);
    setNewHomophone({ words: "", meanings: "" });
    setShowAddHomophone(false);
    await saveSection("homophones", updated);
  };

  // True/False handlers
  const deleteTrueFalse = async (correct: string) => {
    const updated = trueFalseData.filter(t => t.correct !== correct);
    setTrueFalseData(updated);
    await saveSection("truefalse", updated);
  };

  const addTrueFalse = async () => {
    if (!newTrueFalse.correct.trim()) return;
    const entry: TrueFalseItem = { correct: newTrueFalse.correct.trim(), wrong: newTrueFalse.wrong.trim() };
    if (newTrueFalse.note.trim()) entry.note = newTrueFalse.note.trim();
    const updated = [...trueFalseData, entry];
    setTrueFalseData(updated);
    setNewTrueFalse({ correct: "", wrong: "", note: "" });
    setShowAddTrueFalse(false);
    await saveSection("truefalse", updated);
  };

  const addPhrasalPhrase = async () => {
    if (!newPhrasalPhrase.phrase.trim()) return;
    const updated = phraseGroups.map(g =>
      g.verb === newPhrasalPhrase.verb
        ? { ...g, phrases: [...g.phrases, { phrase: newPhrasalPhrase.phrase.trim(), definition: newPhrasalPhrase.definition.trim(), example: newPhrasalPhrase.example.trim() }] }
        : g
    );
    setPhraseGroups(updated);
    setNewPhrasalPhrase({ verb: "", phrase: "", definition: "", example: "" });
    setShowAddPhrasalPhrase(false);
    await saveSection("phrases", updated);
  };

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: "var(--navy)", fontFamily: font, color: "var(--text-muted)", fontSize: "16px" }}>
        Loading...
      </div>
    );
  }

  if (!userEmail) {
    return <LoginForm />;
  }

  if (userEmail !== ADMIN_EMAIL) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: "var(--navy)" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: font, fontSize: "32px", fontWeight: 700, color: "var(--amber)", marginBottom: "12px" }}>Access Denied</div>
          <div style={{ fontFamily: font, fontSize: "16px", color: "var(--text-muted)", marginBottom: "20px" }}>Logged in as {userEmail} — not the admin account.</div>
          <button onClick={() => supabase.auth.signOut().then(() => window.location.reload())} style={btnStyle(false)}>Sign out</button>
        </div>
      </div>
    );
  }

  const tabBtn = (label: string, key: typeof activeTab) => (
    <button
      onClick={() => setActiveTab(key)}
      style={{
        fontFamily: font, fontSize: "14px", fontWeight: activeTab === key ? 600 : 400,
        padding: "10px 28px",
        background: activeTab === key ? "rgba(200,146,42,0.12)" : "transparent",
        border: "none",
        borderBottom: activeTab === key ? "2px solid var(--amber)" : "2px solid transparent",
        color: activeTab === key ? "var(--amber)" : "var(--text-muted)",
        cursor: "pointer",
        letterSpacing: "0.05em",
        textTransform: "uppercase",
      }}
    >{label}</button>
  );

  return (
    <div style={{ minHeight: "100vh", background: "var(--navy)", padding: "40px 56px" }}>
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "32px" }}>
          <div>
            <div style={{ fontFamily: font, fontSize: "28px", fontWeight: 700, color: "#f5c518", letterSpacing: "0.08em" }}>BOZAR ESL — Admin</div>
            <div style={{ fontFamily: font, fontSize: "13px", color: "var(--text-muted)", marginTop: "4px" }}>{userEmail}</div>
          </div>
          <button
            onClick={seedFromTs}
            style={{ ...btnStyle(false), borderColor: "#7ec8e3", color: "#7ec8e3" }}
          >Seed from .ts files</button>
        </div>

        {/* Status message */}
        {status && (
          <div style={{
            fontFamily: font, fontSize: "14px",
            color: status.startsWith("Error") ? "#ff7070" : "#4caf50",
            background: status.startsWith("Error") ? "rgba(255,100,100,0.1)" : "rgba(76,175,80,0.1)",
            border: `1px solid ${status.startsWith("Error") ? "#ff7070" : "#4caf50"}`,
            borderRadius: "4px", padding: "10px 20px", marginBottom: "20px",
          }}>{status}</div>
        )}

        {/* Tabs */}
        <div style={{ borderBottom: "1px solid var(--border)", marginBottom: "28px" }}>
          {tabBtn("Words", "words")}
          {tabBtn("Expressions", "expressions")}
          {tabBtn("Phrases", "phrases")}
          {tabBtn("Diminutives", "diminutives")}
          {tabBtn("Homophones", "homophones")}
          {tabBtn("True/False", "truefalse")}
        </div>

        {/* Words tab */}
        {activeTab === "words" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div style={{ fontFamily: font, fontSize: "14px", color: "var(--text-muted)" }}>{words.length} words</div>
              <button onClick={() => setShowAddWord(true)} style={{ ...btnStyle(true) }}>+ Add Word</button>
            </div>

            {showAddWord && (
              <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
                  <p style={{ fontFamily: font, fontSize: "17px", color: "var(--cream)", marginBottom: "20px" }}>Add Word</p>
                  {([["Word", "word"], ["Definition", "definition"], ["Example", "example"], ["Letter", "letter"], ["Arabic", "arabic"]] as [string, keyof typeof newWord][]).map(([label, key]) => (
                    <div key={key} style={{ marginBottom: "14px" }}>
                      <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>{label}</label>
                      <input value={newWord[key]} onChange={e => setNewWord(p => ({ ...p, [key]: e.target.value }))} style={inputStyle} />
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
                    <button onClick={() => setShowAddWord(false)} style={btnStyle()}>Cancel</button>
                    <button onClick={addWord} style={btnStyle(true)}>Add</button>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: "grid", gap: "8px" }}>
              {words.map(w => (
                <div key={w.word} style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "14px 16px", background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", gap: "16px" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: font, fontSize: "15px", fontWeight: 600, color: "var(--amber)", marginBottom: "4px" }}>{w.word}</div>
                    <div style={{ fontFamily: font, fontSize: "13px", color: "var(--text-muted)" }}>{w.definition}</div>
                  </div>
                  <button
                    onClick={() => deleteWord(w.word)}
                    style={{ background: "none", border: "none", color: "orange", cursor: "pointer", fontSize: "16px", padding: "2px 6px", flexShrink: 0 }}
                    title="Delete word"
                  >✕</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Expressions tab */}
        {activeTab === "expressions" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div style={{ fontFamily: font, fontSize: "14px", color: "var(--text-muted)" }}>{sections.length} sections</div>
              <button onClick={() => setShowAddPhrase(true)} style={btnStyle(true)}>+ Add Phrase</button>
            </div>

            {showAddPhrase && (
              <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
                  <p style={{ fontFamily: font, fontSize: "17px", color: "var(--cream)", marginBottom: "20px" }}>Add Phrase</p>
                  <div style={{ marginBottom: "14px" }}>
                    <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>Section</label>
                    <select value={newPhrase.section} onChange={e => setNewPhrase(p => ({ ...p, section: e.target.value }))} style={{ ...inputStyle, appearance: "none" }}>
                      <option value="">-- choose section --</option>
                      {sections.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                    </select>
                  </div>
                  <div style={{ marginBottom: "14px" }}>
                    <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>Phrase</label>
                    <input value={newPhrase.phrase} onChange={e => setNewPhrase(p => ({ ...p, phrase: e.target.value }))} style={inputStyle} />
                  </div>
                  <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
                    <button onClick={() => setShowAddPhrase(false)} style={btnStyle()}>Cancel</button>
                    <button onClick={addExpression} style={btnStyle(true)}>Add</button>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: "grid", gap: "24px" }}>
              {sections.map(s => (
                <div key={s.title}>
                  <div style={{ fontFamily: font, fontSize: "13px", fontWeight: 700, color: "var(--amber)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "10px", paddingBottom: "6px", borderBottom: "1px solid var(--border)" }}>
                    {s.title} <span style={{ fontWeight: 400, opacity: 0.6 }}>({s.phrases.length})</span>
                  </div>
                  <div style={{ display: "grid", gap: "6px" }}>
                    {s.phrases.map(ph => (
                      <div key={ph.phrase} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 14px", background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "3px", gap: "12px" }}>
                        <span style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)" }}>{ph.phrase}</span>
                        <button onClick={() => deletePhrase(s.title, ph.phrase)} style={{ background: "none", border: "none", color: "orange", cursor: "pointer", fontSize: "15px", padding: "2px 6px", flexShrink: 0 }} title="Delete phrase">✕</button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Phrases tab */}
        {activeTab === "phrases" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div style={{ fontFamily: font, fontSize: "14px", color: "var(--text-muted)" }}>{phraseGroups.length} verb groups</div>
              <button onClick={() => setShowAddPhrasalPhrase(true)} style={btnStyle(true)}>+ Add Phrase</button>
            </div>

            {showAddPhrasalPhrase && (
              <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
                  <p style={{ fontFamily: font, fontSize: "17px", color: "var(--cream)", marginBottom: "20px" }}>Add Phrasal Phrase</p>
                  <div style={{ marginBottom: "14px" }}>
                    <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>Verb</label>
                    <select value={newPhrasalPhrase.verb} onChange={e => setNewPhrasalPhrase(p => ({ ...p, verb: e.target.value }))} style={{ ...inputStyle, appearance: "none" }}>
                      <option value="">-- choose verb --</option>
                      {phraseGroups.map(g => <option key={g.verb} value={g.verb}>{g.verb}</option>)}
                    </select>
                  </div>
                  {([["Phrase", "phrase"], ["Definition", "definition"], ["Example", "example"]] as [string, keyof typeof newPhrasalPhrase][]).map(([label, key]) => (
                    <div key={key} style={{ marginBottom: "14px" }}>
                      <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>{label}</label>
                      <input value={newPhrasalPhrase[key]} onChange={e => setNewPhrasalPhrase(p => ({ ...p, [key]: e.target.value }))} style={inputStyle} />
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
                    <button onClick={() => setShowAddPhrasalPhrase(false)} style={btnStyle()}>Cancel</button>
                    <button onClick={addPhrasalPhrase} style={btnStyle(true)}>Add</button>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: "grid", gap: "24px" }}>
              {phraseGroups.map(g => (
                <div key={g.verb}>
                  <div style={{ fontFamily: font, fontSize: "13px", fontWeight: 700, color: "var(--amber)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "10px", paddingBottom: "6px", borderBottom: "1px solid var(--border)" }}>
                    {g.verb} <span style={{ fontWeight: 400, opacity: 0.6 }}>({g.phrases.length})</span>
                  </div>
                  <div style={{ display: "grid", gap: "6px" }}>
                    {g.phrases.map(ph => (
                      <div key={ph.phrase} style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "10px 14px", background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "3px", gap: "12px" }}>
                        <div>
                          <div style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: "var(--cream)" }}>{ph.phrase}</div>
                          {ph.definition && <div style={{ fontFamily: font, fontSize: "13px", color: "var(--text-muted)", marginTop: "2px" }}>{ph.definition}</div>}
                        </div>
                        <button onClick={() => deletePhrasalPhrase(g.verb, ph.phrase)} style={{ background: "none", border: "none", color: "orange", cursor: "pointer", fontSize: "15px", padding: "2px 6px", flexShrink: 0 }} title="Delete phrase">✕</button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {/* Diminutives tab */}
        {activeTab === "diminutives" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div style={{ fontFamily: font, fontSize: "14px", color: "var(--text-muted)" }}>{diminutivesData.length} entries</div>
              <button onClick={() => setShowAddDiminutive(true)} style={btnStyle(true)}>+ Add Entry</button>
            </div>

            {showAddDiminutive && (
              <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
                  <p style={{ fontFamily: font, fontSize: "17px", color: "var(--cream)", marginBottom: "20px" }}>Add Diminutive</p>
                  <div style={{ marginBottom: "14px" }}>
                    <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>Full Name</label>
                    <input value={newDiminutive.fullName} onChange={e => setNewDiminutive(p => ({ ...p, fullName: e.target.value }))} style={inputStyle} />
                  </div>
                  <div style={{ marginBottom: "14px" }}>
                    <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>Nicknames</label>
                    <input value={newDiminutive.nicknames} onChange={e => setNewDiminutive(p => ({ ...p, nicknames: e.target.value }))} style={inputStyle} />
                  </div>
                  <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
                    <button onClick={() => setShowAddDiminutive(false)} style={btnStyle()}>Cancel</button>
                    <button onClick={addDiminutive} style={btnStyle(true)}>Add</button>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: "grid", gap: "8px" }}>
              {diminutivesData.map(d => (
                <div key={d.fullName} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", gap: "16px" }}>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontFamily: font, fontSize: "15px", fontWeight: 600, color: "var(--amber)" }}>{d.fullName}</span>
                    <span style={{ fontFamily: font, fontSize: "13px", color: "var(--text-muted)", marginLeft: "12px" }}>{d.nicknames}</span>
                  </div>
                  <button onClick={() => deleteDiminutive(d.fullName)} style={{ background: "none", border: "none", color: "orange", cursor: "pointer", fontSize: "16px", padding: "2px 6px", flexShrink: 0 }} title="Delete entry">✕</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Homophones tab */}
        {activeTab === "homophones" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div style={{ fontFamily: font, fontSize: "14px", color: "var(--text-muted)" }}>{homophonesData.length} entries</div>
              <button onClick={() => setShowAddHomophone(true)} style={btnStyle(true)}>+ Add Entry</button>
            </div>

            {showAddHomophone && (
              <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
                  <p style={{ fontFamily: font, fontSize: "17px", color: "var(--cream)", marginBottom: "20px" }}>Add Homophone</p>
                  <div style={{ marginBottom: "14px" }}>
                    <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>Words (e.g. "air / heir")</label>
                    <input value={newHomophone.words} onChange={e => setNewHomophone(p => ({ ...p, words: e.target.value }))} style={inputStyle} />
                  </div>
                  <div style={{ marginBottom: "14px" }}>
                    <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>Meanings</label>
                    <input value={newHomophone.meanings} onChange={e => setNewHomophone(p => ({ ...p, meanings: e.target.value }))} style={inputStyle} />
                  </div>
                  <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
                    <button onClick={() => setShowAddHomophone(false)} style={btnStyle()}>Cancel</button>
                    <button onClick={addHomophone} style={btnStyle(true)}>Add</button>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: "grid", gap: "8px" }}>
              {homophonesData.map(h => (
                <div key={h.words} style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "12px 16px", background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", gap: "16px" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: font, fontSize: "15px", fontWeight: 600, color: "var(--amber)", marginBottom: "4px" }}>{h.words}</div>
                    <div style={{ fontFamily: font, fontSize: "13px", color: "var(--text-muted)" }}>{h.meanings}</div>
                  </div>
                  <button onClick={() => deleteHomophone(h.words)} style={{ background: "none", border: "none", color: "orange", cursor: "pointer", fontSize: "16px", padding: "2px 6px", flexShrink: 0 }} title="Delete entry">✕</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* True/False tab */}
        {activeTab === "truefalse" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div style={{ fontFamily: font, fontSize: "14px", color: "var(--text-muted)" }}>{trueFalseData.length} entries</div>
              <button onClick={() => setShowAddTrueFalse(true)} style={btnStyle(true)}>+ Add Entry</button>
            </div>

            {showAddTrueFalse && (
              <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "520px", width: "90%" }}>
                  <p style={{ fontFamily: font, fontSize: "17px", color: "var(--cream)", marginBottom: "20px" }}>Add True/False Entry</p>
                  <div style={{ marginBottom: "14px" }}>
                    <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>Correct Sentence</label>
                    <input value={newTrueFalse.correct} onChange={e => setNewTrueFalse(p => ({ ...p, correct: e.target.value }))} style={inputStyle} />
                  </div>
                  <div style={{ marginBottom: "14px" }}>
                    <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>Wrong Sentence</label>
                    <input value={newTrueFalse.wrong} onChange={e => setNewTrueFalse(p => ({ ...p, wrong: e.target.value }))} style={inputStyle} />
                  </div>
                  <div style={{ marginBottom: "14px" }}>
                    <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>Note (optional)</label>
                    <input value={newTrueFalse.note} onChange={e => setNewTrueFalse(p => ({ ...p, note: e.target.value }))} style={inputStyle} />
                  </div>
                  <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
                    <button onClick={() => setShowAddTrueFalse(false)} style={btnStyle()}>Cancel</button>
                    <button onClick={addTrueFalse} style={btnStyle(true)}>Add</button>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: "grid", gap: "8px" }}>
              {trueFalseData.map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "14px 16px", background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", gap: "16px" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: font, fontSize: "14px", color: "#4caf50", marginBottom: "4px" }}>{t.correct}</div>
                    <div style={{ fontFamily: font, fontSize: "14px", color: "#ff7070", marginBottom: t.note ? "6px" : 0 }}>{t.wrong}</div>
                    {t.note && <div style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", fontStyle: "italic" }}>{t.note}</div>}
                  </div>
                  <button onClick={() => deleteTrueFalse(t.correct)} style={{ background: "none", border: "none", color: "orange", cursor: "pointer", fontSize: "16px", padding: "2px 6px", flexShrink: 0 }} title="Delete entry">✕</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
