PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS messages (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 24),
 body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 280),
 avatar TEXT NOT NULL,
 parent INTEGER REFERENCES messages(id) ON DELETE CASCADE,
 region TEXT,
 created INTEGER NOT NULL,
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','public')),
 ip TEXT,
 client TEXT
);
CREATE INDEX IF NOT EXISTS feed ON messages(status,id);
CREATE INDEX IF NOT EXISTS regional ON messages(region,status,id);
CREATE INDEX IF NOT EXISTS replies ON messages(parent);
CREATE INDEX IF NOT EXISTS moderation ON messages(client,created);
CREATE TABLE IF NOT EXISTS likes(
 post INTEGER NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
 voter TEXT NOT NULL, PRIMARY KEY(post,voter)
);
CREATE TABLE IF NOT EXISTS blocks(client TEXT PRIMARY KEY, until_time INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS limits(client TEXT PRIMARY KEY, start INTEGER NOT NULL, hits INTEGER NOT NULL);

CREATE TABLE IF NOT EXISTS quotas(bucket TEXT PRIMARY KEY, used INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS regions(region TEXT PRIMARY KEY, n INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS reactions(post INTEGER PRIMARY KEY REFERENCES messages(id) ON DELETE CASCADE,n INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS expiry ON messages(created) WHERE client IS NOT NULL;
CREATE INDEX IF NOT EXISTS pending_age ON messages(created) WHERE status='pending';
CREATE TABLE IF NOT EXISTS capacity(id INTEGER PRIMARY KEY, n INTEGER NOT NULL);
INSERT OR IGNORE INTO capacity VALUES(1,0);
CREATE TRIGGER IF NOT EXISTS new_message AFTER INSERT ON messages BEGIN
 UPDATE capacity SET n=n+1 WHERE id=1;
END;
CREATE TRIGGER IF NOT EXISTS published AFTER UPDATE OF status ON messages
WHEN NEW.status='public' AND OLD.status='pending' BEGIN
 INSERT INTO regions VALUES(coalesce(NEW.region,''),1) ON CONFLICT(region) DO UPDATE SET n=n+1;
END;
CREATE TRIGGER IF NOT EXISTS removed AFTER DELETE ON messages BEGIN
 UPDATE capacity SET n=n-1 WHERE id=1;
 UPDATE regions SET n=n-1 WHERE region=coalesce(OLD.region,'') AND OLD.status='public';
END;
CREATE TRIGGER IF NOT EXISTS reacted AFTER INSERT ON likes BEGIN
 INSERT INTO reactions VALUES(NEW.post,1) ON CONFLICT(post) DO UPDATE SET n=n+1;
END;
CREATE TRIGGER IF NOT EXISTS short_text BEFORE INSERT ON messages
WHEN length(NEW.body)>280 OR length(NEW.name)>24 BEGIN
 SELECT RAISE(ABORT,'Text too long');
END;

-- Automatic publication inserts directly into the public feed.
CREATE TRIGGER IF NOT EXISTS published_on_insert AFTER INSERT ON messages
WHEN NEW.status='public' BEGIN
 INSERT INTO regions VALUES(coalesce(NEW.region,''),1) ON CONFLICT(region) DO UPDATE SET n=n+1;
END;

CREATE TABLE IF NOT EXISTS operations(id INTEGER PRIMARY KEY, notified INTEGER DEFAULT 0,retry INTEGER DEFAULT 0,version TEXT DEFAULT '');
INSERT OR IGNORE INTO operations(id) VALUES(1);
CREATE INDEX IF NOT EXISTS top_posts ON messages(status,parent,id);

CREATE TABLE IF NOT EXISTS scores(
 mode INTEGER NOT NULL CHECK(mode BETWEEN 0 AND 2),
 pilot TEXT NOT NULL,
 points INTEGER NOT NULL CHECK(points>0),
 recorded INTEGER NOT NULL,
 PRIMARY KEY(mode,pilot)
);
