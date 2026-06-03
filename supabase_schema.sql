-- Supabase Database Schema for UniLang Study Platform

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS profiles (
    id TEXT PRIMARY KEY,
    username TEXT DEFAULT 'Alex Chen',
    study_days INTEGER DEFAULT 128,
    target_language TEXT DEFAULT 'en',
    toeic_progress INTEGER DEFAULT 78,
    jlpt_progress INTEGER DEFAULT 42,
    total_quizzes INTEGER DEFAULT 1482,
    mastered_words INTEGER DEFAULT 856,
    global_percentile INTEGER DEFAULT 92,
    trophies INTEGER DEFAULT 12,
    radar_points TEXT DEFAULT '50,15 84,40 68,80 35,78 20,35',
    daily_reminder BOOLEAN DEFAULT true,
    new_content_notification BOOLEAN DEFAULT true,
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Seed initial profile
INSERT INTO profiles (
    id, username, study_days, target_language, toeic_progress, jlpt_progress, 
    total_quizzes, mastered_words, global_percentile, trophies, radar_points, 
    daily_reminder, new_content_notification
) VALUES (
    'default-user', 'Alex Chen', 128, 'en', 78, 42, 
    1482, 856, 92, 12, '50,15 84,40 68,80 35,78 20,35', 
    true, true
) ON CONFLICT (id) DO NOTHING;


-- 2. Vocabulary Table
CREATE TABLE IF NOT EXISTS vocabulary (
    id BIGSERIAL PRIMARY KEY,
    user_id TEXT DEFAULT 'default-user',
    word TEXT NOT NULL,
    pos TEXT NOT NULL,
    pron TEXT,
    meaning TEXT NOT NULL,
    sentence TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Seed initial vocabulary
INSERT INTO vocabulary (word, pos, pron, meaning, sentence) VALUES
('Perspicacious', 'Adj.', '/ˌpɜː.spɪˈkeɪ.ʃəs/', '有洞察力的，聰穎的', 'He is perspicacious enough to realize that things were not as they seemed.'),
('Resilience', 'Noun', '/rɪˈzɪl.jəns/', '恢復力，韌性', 'The plant''s resilience allowed it to survive the harsh winter conditions.'),
('Enigma', 'Noun', '/ɪˈnɪɡ.mə/', '謎，難以理解的事物', 'The disappearance of the ancient civilization remains an enigma to archaeologists.');


-- 3. Quizzes Table
CREATE TABLE IF NOT EXISTS quizzes (
    id BIGSERIAL PRIMARY KEY,
    language TEXT NOT NULL,
    question TEXT NOT NULL,
    options TEXT[] NOT NULL,
    correct INTEGER NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Seed initial quizzes
INSERT INTO quizzes (language, question, options, correct) VALUES
-- English (TOEIC)
('en', 'The new software update is designed to make the system more ------- to user commands.', ARRAY['(A) response', '(B) responsive', '(C) responsively', '(D) respondent'], 1),
('en', 'Employees are reminded that all vacation requests must be submitted ------- writing to the HR department.', ARRAY['(A) in', '(B) by', '(C) to', '(D) with'], 0),
('en', 'The marketing director presented a highly ------- strategy for the upcoming product launch.', ARRAY['(A) innovate', '(B) innovation', '(C) innovative', '(D) innovatively'], 2),
-- Japanese (JLPT)
('jp', 'このプロジェクトは、皆さんの協力＿＿＿＿成功しないでしょう。', ARRAY['(A) なしには', '(B) なしでは', '(C) なしから', '(D) なしでも'], 0),
('jp', '山田さんはいつも約束の時間に遅れる。今日は＿＿＿＿遅れずに来るだろうか。', ARRAY['(A) ぜひとも', '(B) はたして', '(C) かならず', '(D) たしかに'], 1),
-- Korean (TOPIK)
('kr', '내일은 비가 _______ 우산을 가져가세요.', ARRAY['(A) 오니까', '(B) 올 테니까', '(C) 오면서', '(D) 오더라도'], 1);


-- 4. Library Table
CREATE TABLE IF NOT EXISTS library (
    id BIGSERIAL PRIMARY KEY,
    volume_name TEXT NOT NULL,
    status TEXT NOT NULL,
    score INTEGER,
    total_score INTEGER DEFAULT 990,
    total_questions INTEGER DEFAULT 200,
    time_limit TEXT DEFAULT '120m',
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Seed initial library
INSERT INTO library (id, volume_name, status, score, total_score, total_questions, time_limit) VALUES
(1, '模擬真題考卷 Vol. 1', 'complete', 985, 990, 200, '120m'),
(2, '模擬真題考卷 Vol. 2', 'incomplete', NULL, 990, 200, '120m'),
(3, '模擬真題考卷 Vol. 3', 'locked', NULL, 990, 200, '120m')
ON CONFLICT (id) DO NOTHING;


-- 5. Explanations Table
CREATE TABLE IF NOT EXISTS explanations (
    id BIGSERIAL PRIMARY KEY,
    library_id BIGINT REFERENCES library(id) ON DELETE CASCADE,
    error_type TEXT NOT NULL,
    question TEXT NOT NULL,
    options TEXT[] NOT NULL,
    correct_option TEXT NOT NULL,
    correct_text TEXT NOT NULL,
    user_option TEXT NOT NULL,
    user_text TEXT NOT NULL,
    note TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Seed initial explanations for Vol. 1 (library_id = 1)
INSERT INTO explanations (
    library_id, error_type, question, options, correct_option, correct_text, user_option, user_text, note
) VALUES (
    1, '錯誤題型：文法', 
    '1. The new software update is designed to make the system more ------- to user commands.',
    ARRAY['response', 'responsive (正解)', 'responsively (您的作答)'],
    'B', 'responsive (正解)', 'C', 'responsively (您的作答)',
    '這裡需要一個形容詞來修飾 the system。make the system + 形容詞 (使系統變得...)。<br>- response (名詞) 回應<br>- <span class="text-primary font-bold bg-primary-fixed px-1">responsive (形容詞) 反應靈敏的</span><br>- responsively (副詞) 反應變捷地'
);

-- 6. RAG Knowledge Sources Table
CREATE TABLE IF NOT EXISTS rag_sources (
    id BIGSERIAL PRIMARY KEY,
    book_name TEXT NOT NULL,
    page_number INTEGER NOT NULL,
    topic TEXT NOT NULL,
    keywords TEXT[] NOT NULL,
    summary TEXT NOT NULL,
    detailed_content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Seed initial RAG knowledge sources
INSERT INTO rag_sources (book_name, page_number, topic, keywords, summary, detailed_content) VALUES
(
    '《多益金色文法聖經》', 
    82, 
    'Although 與 Despite 的用法差異', 
    ARRAY['although', 'despite', 'though', 'in spite of', '多益', '文法'],
    'Although 後面要接完整句子（主詞+動詞），而 Despite 後面只能接名詞短語或動名詞。',
    '根據官方指南第 82 頁：\n1. Although / Even though / Though 是連接詞 (Conjunctions)，引導讓步狀語從句，後接完整句子（含主詞與動詞）。例如：Although it rained, we went out.\n2. Despite / In spite of 是介係詞 (Prepositions)，後面只能接名詞、代名詞或動名詞 (V-ing)。例如：Despite the rain, we went out.\n因此，若空格後方僅有名詞短語，必須選 Despite而非 Although。'
),
(
    '《日檢 N3 文法對手書》', 
    142, 
    'うちに 與 あいだに 的用法對比', 
    ARRAY['うちに', 'あいだに', '日檢', 'N3', '文法'],
    'うちに 強調要在某個狀態改變之前趕快做某事；あいだに 則單純表示在某個時間段內進行某個動作。',
    '根據日檢官方指南第 142 頁：\n1. ～うちに (在...期間之內)：強調「趁著某個狀態還沒有改變，如果不做之後就來不及了」的意圖。例如：熱いうちに食べてください (趁熱快吃，冷了就不好吃)。\n2. ～あいだに (在...期間)：表示「在某個特定的時間段內，進行了某個動作」，不帶有「狀態改變前趕快做」的迫切感。例如：留守のあいだに泥棒が入った (不在家的時候小偷進來了)。\n因此，含有「趁著狀態未變」且有主觀動作的句子中，必須使用 うちに。'
),
(
    '《商業職場英語詞彙庫》', 
    58, 
    '商業寫作中 implement 的替換字詞', 
    ARRAY['implement', 'execute', 'carry out', 'replace', '替換', '多益'],
    '在商業職場情境中，implement（實施/執行）可以換成 execute 以展現專業的執行力，或 carry out 作為日常事務的表達。',
    '根據商業寫作指南第 58 頁：\n1. implement 是「實施、落實」的意思，常用於計畫、政策、系統的啟用。例如：implement a new policy。\n2. 在職場高級英文中，若想強調「精確、有策略性地完成任務或專案」，換成 execute (執行、遂行) 最有專業職場感。例如：execute the marketing plan。\n3. 若是一般的行政執行，也可以使用片語 carry out 進行口語或公文代換。'
);

