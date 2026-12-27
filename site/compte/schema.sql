-- Base du compte Limpide (Cloudflare D1, SQLite). Aucune colonne ne contient de mot de passe : il n'y en a pas.
CREATE TABLE IF NOT EXISTS comptes (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  prenom TEXT NOT NULL DEFAULT '',
  themes TEXT NOT NULL DEFAULT '[]',
  choix TEXT NOT NULL,
  donnees TEXT NOT NULL DEFAULT '{}',
  version INTEGER NOT NULL DEFAULT 0,
  cree_le INTEGER NOT NULL,
  vu_le INTEGER NOT NULL,
  prevenu_le INTEGER
);
CREATE INDEX IF NOT EXISTS comptes_vus ON comptes (vu_le);
-- Appareils connectés. Le jeton du cookie n'est jamais écrit : seule sa signature l'est.
CREATE TABLE IF NOT EXISTS sessions (
  jeton TEXT PRIMARY KEY,
  compte TEXT NOT NULL,
  cree_le INTEGER NOT NULL,
  expire_le INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_compte ON sessions (compte);
-- Codes reçus par e-mail, signés, valables dix minutes et cinq essais.
CREATE TABLE IF NOT EXISTS codes (
  cle TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  essais INTEGER NOT NULL DEFAULT 0,
  expire_le INTEGER NOT NULL
);
-- Limites contre les abus. Les adresses e-mail et IP y figurent sous forme de signatures.
CREATE TABLE IF NOT EXISTS compteurs (
  cle TEXT PRIMARY KEY,
  n INTEGER NOT NULL,
  expire_le INTEGER NOT NULL
);
