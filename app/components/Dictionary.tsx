"use client";
import { useState, useEffect, useRef } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { getAvailableLetters, eslWords, Word } from "../data/words";
import WordCard from "./WordCard";
import DiminutivesView from "./DiminutivesView";
import PhrasesView from "./PhrasesView";
import TrueFalseView from "./TrueFalseView";
import ExpressionsView from "./ExpressionsView";
import GrammarView from "./GrammarView";
import HomophonesView from "./HomophonesView";
import FoodView from "./FoodView";
import NumbersView from "./NumbersView";
import AuthWidget from "./AuthWidget";
import { supabase } from "../lib/supabase";
import { loadUserData, saveUserData } from "../lib/sync";

const font = "'Myriad Pro', 'Myriad', 'Helvetica Neue', Arial, sans-serif";

export default function Dictionary() {
  const [baseWords, setBaseWords] = useState(eslWords);
  const [activeLetter, setActiveLetter] = useState("GRAMMAR");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [favArr, setFavArr] = useLocalStorage<string[]>("dict_favorites", []);
  const favorites = new Set(favArr);
  const setFavorites = (fn: (prev: Set<string>) => Set<string>) =>
    setFavArr(prev => [...fn(new Set(prev))]);
  const [activeSection, setActiveSection] = useState<string | null>("grammar");
  const toggleSection = (name: string) => { setActiveSection(prev => prev === name ? null : name); setSidebarOpen(false); };
  const vocabOpen = activeSection === "vocab";
  const phrasesOpen = activeSection === "phrasalverbs";
  const trueFalseOpen = activeSection === "truefalse";
  const grammarOpen = activeSection === "grammar";
  const diminutivesOpen = activeSection === "diminutives";
  const homophonesOpen = activeSection === "homophones";
  const numbersOpen = activeSection === "numbers";
  const foodOpen = activeSection === "food";
  const phrasesOpen2 = activeSection === "phrases";
  const isExpressions = activeLetter === "EXPRESSIONS";
  const isGrammar = activeLetter === "GRAMMAR";
  const [deletedArr, setDeletedArr] = useLocalStorage<string[]>("dict_deleted", []);
  const deleted = new Set(deletedArr);
  const setDeleted = (fn: (prev: Set<string>) => Set<string>) =>
    setDeletedArr(prev => [...fn(new Set(prev))]);
  const [editedWords, setEditedWords] = useLocalStorage<Record<string, Word>>("dict_edited", {});
  const [addedWords, setAddedWords] = useLocalStorage<Word[]>("dict_added", []);
  // Supabase sync
  const syncDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstMount = useRef(true);
  const supabaseLoaded = useRef(false);

  // On mount: fetch global content from API
  useEffect(() => {
    fetch("/api/content/words")
      .then(r => r.json())
      .then(json => { if (json.data) setBaseWords(json.data); })
      .catch(() => {});
  }, []);

  // On mount and on auth change: load from Supabase if logged in
  useEffect(() => {
    const syncFromSupabase = async () => {
      const userData = await loadUserData();
      supabaseLoaded.current = true;
      if (!userData) return;
      // Only overwrite local state if Supabase actually has data,
      // otherwise upload local data to Supabase so it's not lost.
      const hasRemoteData = userData.favorites.length > 0 || userData.deleted.length > 0 || userData.added_words.length > 0;
      if (hasRemoteData) {
        setFavArr(userData.favorites);
        setDeletedArr(userData.deleted);
        setEditedWords(userData.edited);
        setAddedWords(userData.added_words);
      } else {
        // Remote is empty — upload local data to Supabase
        const localFavs = JSON.parse(localStorage.getItem("dict_favorites") || "[]");
        const localDeleted = JSON.parse(localStorage.getItem("dict_deleted") || "[]");
        const localEdited = JSON.parse(localStorage.getItem("dict_edited") || "{}");
        const localAdded = JSON.parse(localStorage.getItem("dict_added") || "[]");
        if (localFavs.length > 0 || localDeleted.length > 0 || localAdded.length > 0) {
          saveUserData({ favorites: localFavs, deleted: localDeleted, edited: localEdited, added_words: localAdded });
        }
      }
    };

    syncFromSupabase();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) syncFromSupabase();
    });
    return () => subscription.unsubscribe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced save to Supabase on any data change
  useEffect(() => {
    if (isFirstMount.current) { isFirstMount.current = false; return; }
    if (!supabaseLoaded.current) return;
    if (syncDebounce.current) clearTimeout(syncDebounce.current);
    syncDebounce.current = setTimeout(() => {
      saveUserData({ favorites: favArr, deleted: deletedArr, edited: editedWords, added_words: addedWords });
    }, 1000);
    return () => { if (syncDebounce.current) clearTimeout(syncDebounce.current); };
  }, [favArr, deletedArr, editedWords, addedWords]);

  const [addingWord, setAddingWord] = useState(false);
  const [newWord, setNewWord] = useState("");
  const [newDef, setNewDef] = useState("");
  const [newEx, setNewEx] = useState("");
  const [vocabSelectMode, setVocabSelectMode] = useState(false);
  const [vocabSelected, setVocabSelected] = useState<Set<string>>(new Set());
  const [vocabConfirmBulk, setVocabConfirmBulk] = useState(false);
  const [vocabLastClickedIndex, setVocabLastClickedIndex] = useState<number | null>(null);
  const availableLetters = getAvailableLetters();

  const editWord = (original: string, updates: { word: string; definition: string; example: string }) => {
    setEditedWords(prev => {
      const existing = prev[original] ?? baseWords.find(w => w.word === original) ?? addedWords.find(w => w.word === original);
      return { ...prev, [original]: { ...(existing as Word), ...updates } };
    });
  };

  const applyEdits = (ws: Word[]) => ws.map(w => editedWords[w.word] ? { ...w, ...editedWords[w.word], _originalKey: w.word } : w);

  const toggleFavorite = (word: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      next.has(word) ? next.delete(word) : next.add(word);
      return next;
    });
  };

  const deleteWord = (word: string) => {
    setDeleted(prev => new Set(prev).add(word));
    setFavorites(prev => { const next = new Set(prev); next.delete(word); return next; });
  };

  const toggleVocabSelect = (key: string, index: number, shiftKey: boolean) => {
    if (shiftKey && vocabLastClickedIndex !== null) {
      const start = Math.min(vocabLastClickedIndex, index);
      const end = Math.max(vocabLastClickedIndex, index);
      const keysInRange = words.slice(start, end + 1).map(w => (w as any)._originalKey ?? w.word);
      setVocabSelected(prev => { const next = new Set(prev); keysInRange.forEach(k => next.add(k)); return next; });
    } else {
      setVocabSelected(prev => { const next = new Set(prev); next.has(key) ? next.delete(key) : next.add(key); return next; });
      setVocabLastClickedIndex(index);
    }
  };

  const deleteVocabSelected = () => {
    vocabSelected.forEach(key => deleteWord(key));
    setVocabSelected(new Set());
    setVocabSelectMode(false);
    setVocabConfirmBulk(false);
  };

  const isFavorites = activeLetter === "FAVORITES";
  const isDiminutives = activeLetter === "DIMINUTIVES";
  const isHomophones = activeLetter === "HOMOPHONES";
  const isNumbers = activeLetter === "NUMBERS";
  const isFood = activeLetter === "FOOD";
  const isPhrases = activeLetter === "PHRASES";
  const isTrueFalse = activeLetter === "TRUEFALSE";

  const saveNewWord = () => {
    if (!newWord.trim()) return;
    setAddedWords(prev => [...prev, { word: newWord.trim(), definition: newDef.trim(), example: newEx.trim(), phonetic: "", partOfSpeech: "", letter: newWord.trim()[0]?.toUpperCase() ?? "", arabic: "" }]);
    setNewWord(""); setNewDef(""); setNewEx("");
    setAddingWord(false);
  };

  const addedForLetter = addedWords.filter(w => !deleted.has(w.word) && w.word[0]?.toUpperCase() === activeLetter);
  const getStarLevel = (key: string): 0 | 1 | 2 => {
    if (favorites.has(key + "__2")) return 2;
    if (favorites.has(key)) return 1;
    return 0;
  };

  const handleStarClick = (key: string, star: 1 | 2) => {
    const current = getStarLevel(key);
    if (current === 1) toggleFavorite(key);
    if (current === 2) toggleFavorite(key + "__2");
    const newLevel = star === 1 ? (current === 1 ? 0 : 1) : (current === 2 ? 1 : 2);
    if (newLevel === 1) toggleFavorite(key);
    if (newLevel === 2) toggleFavorite(key + "__2");
  };

  const allWords = [...addedWords, ...baseWords].filter((w, i, arr) => arr.findIndex(x => x.word === w.word) === i);
  const favoriteWords: Word[] = applyEdits(allWords.filter(w => getStarLevel(w.word) > 0 && !deleted.has(w.word))).sort((a, b) => getStarLevel(b.word) - getStarLevel(a.word));
  const words = isFavorites ? favoriteWords : applyEdits([...baseWords.filter(w => w.letter?.toUpperCase() === activeLetter && !deleted.has(w.word)), ...addedForLetter]);

  const navBtn = (label: string, key: string, count: number) => {
    const isActive = activeLetter === key;
    return (
      <button
        key={key}
        onClick={() => { setActiveLetter(key); setSidebarOpen(false); }}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 24px",
          background: isActive ? "rgba(200, 146, 42, 0.12)" : "transparent",
          border: "none",
          borderLeft: isActive ? "3px solid var(--amber)" : "3px solid transparent",
          cursor: "pointer",
          transition: "all 0.2s ease",
        }}
      >
        <span style={{
          fontFamily: font,
          fontSize: "14px",
          fontWeight: isActive ? 600 : 400,
          color: key === "FAVORITES" ? "#4caf50" : isActive ? "var(--amber)" : "var(--text-primary)",
          letterSpacing: "0.05em",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}>
          {key === "FAVORITES" && <span style={{ fontSize: "17px", color: "#4caf50" }}>★</span>}
          {label}
        </span>
        <span style={{
          fontSize: "11px",
          color: isActive ? "var(--amber-light)" : "var(--text-muted)",
          fontFamily: font,
          fontStyle: "italic",
        }}>{count}</span>
      </button>
    );
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <AuthWidget />

      {/* Mobile hamburger */}
      <button className="mobile-menu-btn" onClick={() => setSidebarOpen(o => !o)} aria-label="Menu">
        {sidebarOpen ? "✕" : "☰"}
      </button>

      {/* Mobile overlay backdrop */}
      <div
        className={`sidebar-overlay${sidebarOpen ? " visible" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`sidebar-drawer${sidebarOpen ? " open" : ""}`} style={{
        width: "var(--sidebar-width)",
        height: "100vh",
        background: "var(--navy-light)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 200,
        overflowY: "auto",
      }}>
        <div style={{ padding: "32px 24px 24px", borderBottom: "1px solid var(--border)" }}>
          <div style={{
            fontFamily: font,
            fontSize: "28px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: "#ffffff",
            lineHeight: 1,
          }}>BOZAR ESL</div>
        </div>

        <nav style={{ padding: "4px 0", flex: 1 }}>
          {/* Grammar */}
          <button
            onClick={() => { toggleSection("grammar"); setActiveLetter("GRAMMAR"); }}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 24px", background: "transparent", border: "none", borderLeft: "3px solid transparent", cursor: "pointer", marginTop: "4px" }}
          >
            <span style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: grammarOpen ? "#90ee90" : "#a0a0a0", textTransform: "uppercase", letterSpacing: "0.2em" }}>Grammar</span>
            <span style={{ color: grammarOpen ? "#90ee90" : "#a0a0a0", fontSize: "16px", fontWeight: 300 }}>
              <span style={{ display: "inline-block", transform: grammarOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>❯</span>
            </span>
          </button>

          {/* Vocab collapsible header */}
          <button
            onClick={() => { toggleSection("vocab"); setActiveLetter("A"); }}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 24px", background: "transparent", border: "none", borderLeft: "3px solid transparent", cursor: "pointer", marginTop: "4px" }}
          >
            <span style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: vocabOpen ? "#90ee90" : "#a0a0a0", textTransform: "uppercase", letterSpacing: "0.2em" }}>Vocabulary</span>
            <span style={{ color: vocabOpen ? "#90ee90" : "#a0a0a0", fontSize: "16px", fontWeight: 300 }}><span style={{ display: "inline-block", transform: vocabOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>❯</span></span>
          </button>

          {vocabOpen && (
            <>
              {navBtn("Favorites", "FAVORITES", favorites.size)}
              <div style={{ height: "1px", background: "var(--border)", margin: "8px 24px" }} />
              {availableLetters.map((letter) =>
                navBtn(letter, letter, baseWords.filter(w => w.letter?.toUpperCase() === letter && !deleted.has(w.word)).length)
              )}
            </>
          )}

          {/* Phrasal Verbs */}
          <button
            onClick={() => { toggleSection("phrasalverbs"); setActiveLetter("PHRASES"); }}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 24px", background: "transparent", border: "none", borderLeft: "3px solid transparent", cursor: "pointer", marginTop: "4px" }}
          >
            <span style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: phrasesOpen ? "#90ee90" : "#a0a0a0", textTransform: "uppercase", letterSpacing: "0.2em" }}>PHRASAL VERBS</span>
            <span style={{ color: phrasesOpen ? "#90ee90" : "#a0a0a0", fontSize: "16px", fontWeight: 300 }}><span style={{ display: "inline-block", transform: phrasesOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>❯</span></span>
          </button>

          {/* Phrases */}
          <button
            onClick={() => { toggleSection("phrases"); setActiveLetter("EXPRESSIONS"); }}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 24px", background: "transparent", border: "none", borderLeft: "3px solid transparent", cursor: "pointer", marginTop: "4px" }}
          >
            <span style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: phrasesOpen2 ? "#90ee90" : "#a0a0a0", textTransform: "uppercase", letterSpacing: "0.2em" }}>EVERYDAY</span>
            <span style={{ color: phrasesOpen2 ? "#90ee90" : "#a0a0a0", fontSize: "16px", fontWeight: 300 }}>
              <span style={{ display: "inline-block", transform: phrasesOpen2 ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>❯</span>
            </span>
          </button>

          {/* TRUE/FALSE */}
          <button
            onClick={() => { toggleSection("truefalse"); setActiveLetter("TRUEFALSE"); }}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 24px", background: "transparent", border: "none", borderLeft: "3px solid transparent", cursor: "pointer", marginTop: "4px" }}
          >
            <span style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: trueFalseOpen ? "#90ee90" : "#a0a0a0", textTransform: "uppercase", letterSpacing: "0.2em" }}>True/False</span>
            <span style={{ color: trueFalseOpen ? "#90ee90" : "#a0a0a0", fontSize: "16px", fontWeight: 300 }}>
              <span style={{ display: "inline-block", transform: trueFalseOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>❯</span>
            </span>
          </button>

          {/* Diminutives */}
          <button
            onClick={() => { toggleSection("diminutives"); setActiveLetter("DIMINUTIVES"); }}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 24px", background: "transparent", border: "none", borderLeft: "3px solid transparent", cursor: "pointer", marginTop: "4px" }}
          >
            <span style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: diminutivesOpen ? "#90ee90" : "#a0a0a0", textTransform: "uppercase", letterSpacing: "0.2em" }}>Diminutives</span>
            <span style={{ color: diminutivesOpen ? "#90ee90" : "#a0a0a0", fontSize: "16px", fontWeight: 300 }}>
              <span style={{ display: "inline-block", transform: diminutivesOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>❯</span>
            </span>
          </button>

          {/* Homophones */}
          <button
            onClick={() => { toggleSection("homophones"); setActiveLetter("HOMOPHONES"); }}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 24px", background: "transparent", border: "none", borderLeft: "3px solid transparent", cursor: "pointer", marginTop: "4px" }}
          >
            <span style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: homophonesOpen ? "#90ee90" : "#a0a0a0", textTransform: "uppercase", letterSpacing: "0.2em" }}>Homophones</span>
            <span style={{ color: homophonesOpen ? "#90ee90" : "#a0a0a0", fontSize: "16px", fontWeight: 300 }}>
              <span style={{ display: "inline-block", transform: homophonesOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>❯</span>
            </span>
          </button>

          {/* Numbers */}
          <button
            onClick={() => { toggleSection("numbers"); setActiveLetter("NUMBERS"); }}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 24px", background: "transparent", border: "none", borderLeft: "3px solid transparent", cursor: "pointer", marginTop: "4px" }}
          >
            <span style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: numbersOpen ? "#90ee90" : "#a0a0a0", textTransform: "uppercase", letterSpacing: "0.2em" }}>Numbers</span>
            <span style={{ color: numbersOpen ? "#90ee90" : "#a0a0a0", fontSize: "16px", fontWeight: 300 }}>
              <span style={{ display: "inline-block", transform: numbersOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>❯</span>
            </span>
          </button>

          {/* Food */}
          <button
            onClick={() => { toggleSection("food"); setActiveLetter("FOOD"); }}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 24px", background: "transparent", border: "none", borderLeft: "3px solid transparent", cursor: "pointer", marginTop: "4px" }}
          >
            <span style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: foodOpen ? "#90ee90" : "#a0a0a0", textTransform: "uppercase", letterSpacing: "0.2em" }}>Food</span>
            <span style={{ color: foodOpen ? "#90ee90" : "#a0a0a0", fontSize: "16px", fontWeight: 300 }}>
              <span style={{ display: "inline-block", transform: foodOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>❯</span>
            </span>
          </button>
        </nav>


        <div style={{
          padding: "20px 24px",
          borderTop: "1px solid var(--border)",
          fontSize: "11px",
          color: "var(--text-muted)",
          fontStyle: "italic",
          letterSpacing: "0.05em",
        }}>
          {availableLetters.length} letters · {baseWords.length} words
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content-area" style={{
        marginLeft: "var(--sidebar-width)",
        flex: 1,
        padding: "48px 56px 80px",
        maxWidth: "1170px",
      }}>
        {isGrammar ? <GrammarView /> : isDiminutives ? <DiminutivesView /> : isHomophones ? <HomophonesView /> : isNumbers ? <NumbersView /> : isFood ? <FoodView /> : isPhrases ? <PhrasesView /> : isTrueFalse ? <TrueFalseView /> : isExpressions ? <ExpressionsView /> : (
          <section>
            {vocabConfirmBulk && (
              <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "380px", width: "90%", textAlign: "center" }}>
                  <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "8px" }}>Delete {vocabSelected.size} {vocabSelected.size === 1 ? "word" : "words"}?</p>
                  <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "20px" }}>
                    <button onClick={() => setVocabConfirmBulk(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
                    <button onClick={deleteVocabSelected} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "orange", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Delete</button>
                  </div>
                </div>
              </div>
            )}
            {addingWord && (
              <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
                  <p style={{ fontFamily: font, fontSize: "17px", color: "var(--cream)", marginBottom: "20px" }}>Add Word</p>
                  {([["Word", newWord, setNewWord], ["Definition", newDef, setNewDef], ["Example", newEx, setNewEx]] as [string, string, (v: string) => void][]).map(([label, value, setter]) => (
                    <div key={label} style={{ marginBottom: "16px" }}>
                      <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>{label}</label>
                      <input value={value} onChange={e => setter(e.target.value)} style={{ width: "100%", fontFamily: font, fontSize: "15px", background: "var(--navy)", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--cream)", padding: "8px 12px", boxSizing: "border-box" }} />
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
                    <button onClick={() => setAddingWord(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
                    <button onClick={saveNewWord} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Add</button>
                  </div>
                </div>
              </div>
            )}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "24px",
              marginBottom: "28px",
              paddingBottom: "16px",
              borderBottom: "1px solid var(--border)",
            }}>
              <span style={{
                fontFamily: font,
                fontSize: "72px",
                fontWeight: 700,
                color: "var(--amber)",
                lineHeight: 0.9,
                opacity: 0.9,
                letterSpacing: "-0.02em",
              }}>
                {isFavorites ? (
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#4caf50" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                  </svg>
                ) : activeLetter}
              </span>
              <div style={{
                fontFamily: font,
                fontSize: "14px",
                fontStyle: "italic",
                color: "var(--text-secondary)",
              }}>
                {isFavorites ? `${words.length} favorite ${words.length === 1 ? "word" : "words"}` : `${words.length} ${words.length === 1 ? "word" : "words"}`}
              </div>
              {vocabSelectMode && vocabSelected.size > 0 && (
                <button
                  onClick={() => setVocabConfirmBulk(true)}
                  style={{ marginLeft: "auto", background: "rgba(255,140,0,0.15)", border: "1px solid orange", borderRadius: "4px", color: "orange", fontFamily: font, fontSize: "13px", fontWeight: 600, padding: "6px 14px", cursor: "pointer" }}
                >Delete {vocabSelected.size} selected</button>
              )}
              <button
                onClick={() => { setVocabSelectMode(v => !v); setVocabSelected(new Set()); }}
                style={{ marginLeft: vocabSelectMode && vocabSelected.size > 0 ? "8px" : "auto", background: vocabSelectMode ? "rgba(126,200,227,0.15)" : "none", border: "1px solid #7ec8e3", borderRadius: "4px", color: "#7ec8e3", fontFamily: font, fontSize: "13px", fontWeight: 600, padding: "6px 14px", cursor: "pointer" }}
              >{vocabSelectMode ? "Cancel" : "☑ Select"}</button>
              {!isFavorites && !vocabSelectMode && (
                <button
                  onClick={() => setAddingWord(true)}
                  style={{ background: "none", border: "1px solid #7ec8e3", borderRadius: "4px", color: "#7ec8e3", fontFamily: font, fontSize: "22px", lineHeight: 1, width: "36px", height: "36px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(126,200,227,0.15)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "none"; }}
                  title="Add new word"
                >+</button>
              )}
            </div>
            <div style={{ display: "grid", gap: "16px" }}>
              {words.map((word, idx) => {
                // Find original key in case word was renamed via edit
                const originalKey = (word as any)._originalKey ?? word.word;
                return (
                  <WordCard
                    key={originalKey}
                    word={word}
                    index={idx}
                    starLevel={getStarLevel(originalKey)}
                    onStarClick={(star) => handleStarClick(originalKey, star)}
                    onDelete={() => deleteWord(originalKey)}
                    onEdit={editWord}
                    selectMode={vocabSelectMode}
                    isSelected={vocabSelected.has(originalKey)}
                    onToggleSelect={(shiftKey) => toggleVocabSelect(originalKey, idx, shiftKey)}
                  />
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Floating To Top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        style={{
          position: "fixed",
          bottom: "32px",
          right: "32px",
          zIndex: 200,
          background: "var(--navy-light)",
          border: "1px solid var(--border)",
          borderRadius: "4px",
          color: "#7ec8e3",
          fontFamily: font,
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "0.1em",
          padding: "10px 16px",
          cursor: "pointer",
          transition: "all 0.2s",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "rgba(126,200,227,0.15)"; e.currentTarget.style.borderColor = "#7ec8e3"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "var(--navy-light)"; e.currentTarget.style.borderColor = "var(--border)"; }}
        title="Scroll to top"
      >TO TOP</button>
    </div>
  );
}
