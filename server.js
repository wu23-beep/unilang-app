// UniLang Full-Stack Server
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS and JSON Parsing
app.use(cors());
app.use(express.json());

// Serve Static Frontend Files from "Unilang-main" subdirectory
app.use(express.static(path.join(__dirname, 'Unilang-main')));

// Initialize Supabase Client if keys are configured
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
let supabase = null;

if (supabaseUrl && supabaseAnonKey && supabaseUrl.trim() !== "" && supabaseAnonKey.trim() !== "") {
    try {
        supabase = createClient(supabaseUrl, supabaseAnonKey);
        console.log('[DB] Connected successfully to Supabase cloud instance.');
    } catch (err) {
        console.error('[DB] Failed to initialize Supabase client:', err.message);
    }
} else {
    console.log('[DB] Running in intelligent local in-memory fallback mode. Configure SUPABASE_URL and SUPABASE_ANON_KEY in your .env file to enable persistent database storage.');
}

// ----------------------------------------------------
// Local In-Memory Fallback Cache / Database Data
// ----------------------------------------------------
let memoryProfile = {
    id: 'default-user',
    username: 'Alex Chen',
    study_days: 128,
    target_language: 'en',
    toeic_progress: 78,
    jlpt_progress: 42,
    total_quizzes: 1482,
    mastered_words: 856,
    global_percentile: 92,
    trophies: 12,
    radar_points: '50,15 84,40 68,80 35,78 20,35',
    daily_reminder: true,
    new_content_notification: true
};

let memoryVocabulary = [
    {
        id: 1,
        word: 'Perspicacious',
        pos: 'Adj.',
        pron: '/ˌpɜː.spɪˈkeɪ.ʃəs/',
        meaning: '有洞察力的，聰穎的',
        sentence: 'He is perspicacious enough to realize that things were not as they seemed.',
        association_ja: '洞察力のある',
        association_ja_pron: 'dousatsuryoku no aru',
        association_ko: '통찰력 있는',
        association_ko_pron: 'tongchallyeog-issneun'
    },
    {
        id: 2,
        word: 'Resilience',
        pos: 'Noun',
        pron: '/rɪˈzɪl.jəns/',
        meaning: '恢復力，韌性',
        sentence: "The plant's resilience allowed it to survive the harsh winter conditions.",
        association_ja: '回復力',
        association_ja_pron: 'kaifukuryoku',
        association_ko: '회복력',
        association_ko_pron: 'hoeboglyeog'
    },
    {
        id: 3,
        word: 'Enigma',
        pos: 'Noun',
        pron: '/ɪˈnɪɡ.mə/',
        meaning: '謎，難以理解的事物',
        sentence: 'The disappearance of the ancient civilization remains an enigma to archaeologists.',
        association_ja: '謎',
        association_ja_pron: 'nazo',
        association_ko: '수수께끼',
        association_ko_pron: 'susukkekki'
    }
];

const memoryQuizzes = [
    // English (TOEIC)
    {
        id: 1,
        language: 'en',
        question: "The new software update is designed to make the system more ------- to user commands.",
        options: ["(A) response", "(B) responsive", "(C) responsively", "(D) respondent"],
        correct: 1
    },
    {
        id: 2,
        language: 'en',
        question: "Employees are reminded that all vacation requests must be submitted ------- writing to the HR department.",
        options: ["(A) in", "(B) by", "(C) to", "(D) with"],
        correct: 0
    },
    {
        id: 3,
        language: 'en',
        question: "The marketing director presented a highly ------- strategy for the upcoming product launch.",
        options: ["(A) innovate", "(B) innovation", "(C) innovative", "(D) innovatively"],
        correct: 2
    },
    // Japanese (JLPT)
    {
        id: 4,
        language: 'jp',
        question: "このプロジェクトは、皆さんの協力＿＿＿＿成功しないでしょう。",
        options: ["(A) なしには", "(B) なしでは", "(C) なしから", "(D) なしでも"],
        correct: 0
    },
    {
        id: 5,
        language: 'jp',
        question: "山田さんはいつも約束の時間に遅れる。今日は＿＿＿＿遅れずに来るだろうか。",
        options: ["(A) ぜひとも", "(B) はたして", "(C) かならず", "(D) たしかに"],
        correct: 1
    },
    // Korean (TOPIK)
    {
        id: 6,
        language: 'kr',
        question: "내일은 비가 _______ 우산을 가져가세요.",
        options: ["(A) 오니까", "(B) 올 테니까", "(C) 오면서", "(D) 오더라도"],
        correct: 1
    }
];

let memoryLibrary = [
    { id: 1, volume_name: '模擬真題考卷 Vol. 1', status: 'complete', score: 985, total_score: 990, total_questions: 200, time_limit: '120m' },
    { id: 2, volume_name: '模擬真題考卷 Vol. 2', status: 'incomplete', score: null, total_score: 990, total_questions: 200, time_limit: '120m' },
    { id: 3, volume_name: '模擬真題考卷 Vol. 3', status: 'locked', score: null, total_score: 990, total_questions: 200, time_limit: '120m' }
];

const memoryExplanations = [
    {
        id: 1,
        library_id: 1,
        error_type: '錯誤題型：文法',
        question: '1. The new software update is designed to make the system more ------- to user commands.',
        options: ['response', 'responsive (正解)', 'responsively (您的作答)'],
        correct_option: 'B',
        correct_text: 'responsive (正解)',
        user_option: 'C',
        user_text: 'responsively (您的作答)',
        note: '這裡需要一個形容詞來修飾 the system。make the system + 形容詞 (使系統變得...)。<br>- response (名詞) 回應<br>- <span class="text-primary font-bold bg-primary-fixed px-1">responsive (形容詞) 反應靈敏的</span><br>- responsively (副詞) 反應變捷地'
    }
];

// ----------------------------------------------------
// REST API ROUTES
// ----------------------------------------------------

// 1. GET User Profile
app.get('/api/profile', async (req, res) => {
    if (supabase) {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', 'default-user')
                .single();
            
            if (error) throw error;
            return res.json(data);
        } catch (err) {
            console.error('[DB Error] Fetching profile:', err.message);
            // Fall back to memory on error
        }
    }
    return res.json(memoryProfile);
});

// 2. POST Save User Settings (target language & notifications)
app.post('/api/profile/settings', async (req, res) => {
    const { targetLanguage, dailyReminder, newContentNotification } = req.body;
    
    // Updates
    const updates = {};
    if (targetLanguage !== undefined) updates.target_language = targetLanguage;
    if (dailyReminder !== undefined) updates.daily_reminder = dailyReminder;
    if (newContentNotification !== undefined) updates.new_content_notification = newContentNotification;

    if (supabase) {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .update(updates)
                .eq('id', 'default-user')
                .select()
                .single();
            
            if (error) throw error;
            return res.json({ success: true, profile: data });
        } catch (err) {
            console.error('[DB Error] Updating settings:', err.message);
            // Fall back to memory update
        }
    }

    // Fallback memory update
    if (targetLanguage !== undefined) memoryProfile.target_language = targetLanguage;
    if (dailyReminder !== undefined) memoryProfile.daily_reminder = dailyReminder;
    if (newContentNotification !== undefined) memoryProfile.new_content_notification = newContentNotification;
    
    return res.json({ success: true, profile: memoryProfile });
});

// 3. GET Vocabulary List
app.get('/api/vocabulary', async (req, res) => {
    if (supabase) {
        try {
            const { data, error } = await supabase
                .from('vocabulary')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) throw error;
            return res.json(data);
        } catch (err) {
            console.error('[DB Error] Fetching vocabulary:', err.message);
        }
    }
    return res.json(memoryVocabulary);
});

const translationDictionary = {
    'reject': { ja: 'ことわる', ja_pron: 'kotowaru', ko: '거절하다', ko_pron: 'geo-jeol-ha-da' },
    'perspicacious': { ja: '洞察力のある', ja_pron: 'dousatsuryoku no aru', ko: '통찰력 있는', ko_pron: 'tongchallyeog-issneun' },
    'resilience': { ja: '回復力', ja_pron: 'kaifukuryoku', ko: '회복력', ko_pron: 'hoeboglyeog' },
    'enigma': { ja: '謎', ja_pron: 'nazo', ko: '수수께끼', ko_pron: 'susukkekki' },
    'implement': { ja: '実行する', ja_pron: 'jikkou suru', ko: '실행하다', ko_pron: 'silhaenghada' },
    'hello': { ja: 'こんにちは', ja_pron: 'konnichiwa', ko: '안녕하세요', ko_pron: 'annyeonghaseyo' }
};

function getCrossLingualAssociation(word) {
    const cleanWord = word.trim().toLowerCase();
    return translationDictionary[cleanWord] || { ja: '関連ワード', ja_pron: '', ko: '관련 단어', ko_pron: '' };
}

// 4. POST Create Vocabulary Word
app.post('/api/vocabulary', async (req, res) => {
    const { word, pos, pron, meaning, sentence } = req.body;
    
    if (!word || !meaning) {
        return res.status(400).json({ error: 'Word and Meaning are required fields.' });
    }

    const assoc = getCrossLingualAssociation(word);
    const newWord = {
        word,
        pos: pos || 'Noun',
        pron: pron || '',
        meaning,
        sentence: sentence || '',
        association_ja: assoc.ja,
        association_ja_pron: assoc.ja_pron,
        association_ko: assoc.ko,
        association_ko_pron: assoc.ko_pron
    };

    if (supabase) {
        try {
            const { data, error } = await supabase
                .from('vocabulary')
                .insert([{ ...newWord, user_id: 'default-user' }])
                .select()
                .single();
            
            if (error) {
                console.warn('[DB Warning] Supabase insert failed with columns, retrying without associations:', error.message);
                const fallbackWord = {
                    word,
                    pos: pos || 'Noun',
                    pron: pron || '',
                    meaning,
                    sentence: sentence || '',
                    user_id: 'default-user'
                };
                const retryResult = await supabase
                    .from('vocabulary')
                    .insert([fallbackWord])
                    .select()
                    .single();
                if (retryResult.error) throw retryResult.error;
                
                const resData = {
                    ...retryResult.data,
                    association_ja: assoc.ja,
                    association_ja_pron: assoc.ja_pron,
                    association_ko: assoc.ko,
                    association_ko_pron: assoc.ko_pron
                };
                return res.status(201).json(resData);
            }
            return res.status(201).json(data);
        } catch (err) {
            console.error('[DB Error] Adding vocabulary:', err.message);
            return res.status(500).json({ error: err.message });
        }
    }

    // Memory Fallback
    const createdWord = {
        id: Date.now(),
        user_id: 'default-user',
        ...newWord,
        created_at: new Date().toISOString()
    };
    memoryVocabulary.unshift(createdWord);
    return res.status(201).json(createdWord);
});

// 5. GET Quiz Questions by Target Language
app.get('/api/quizzes', async (req, res) => {
    const lang = req.query.lang || 'en';
    
    if (supabase) {
        try {
            const { data, error } = await supabase
                .from('quizzes')
                .select('*')
                .eq('language', lang)
                .order('id', { ascending: true });
            
            if (error) throw error;
            return res.json(data);
        } catch (err) {
            console.error('[DB Error] Fetching quizzes:', err.message);
        }
    }

    // Fallback Memory Filtering
    const filteredQuizzes = memoryQuizzes.filter(q => q.language === lang);
    return res.json(filteredQuizzes);
});

// 6. POST Submit Quiz Answers / Record Session
app.post('/api/quizzes/submit', (req, res) => {
    const { answers } = req.body;
    
    // In this simulation, we'll increment the user's completed quiz count
    if (supabase) {
        // Run update query on supabase (increment total_quizzes counter)
        supabase.rpc('increment_total_quizzes', { user_id: 'default-user' })
            .then(({ error }) => {
                if (error) {
                    // If RPC fails, try manual update
                    supabase.from('profiles').select('total_quizzes').eq('id', 'default-user').single()
                        .then(({ data }) => {
                            if (data) {
                                supabase.from('profiles').update({ total_quizzes: data.total_quizzes + 1 }).eq('id', 'default-user').then(() => {});
                            }
                        });
                }
            });
    } else {
        memoryProfile.total_quizzes += 1;
    }
    
    return res.json({ success: true, message: 'Quiz session submitted successfully.' });
});

// 7. GET Library Exam Papers
app.get('/api/library', async (req, res) => {
    if (supabase) {
        try {
            const { data, error } = await supabase
                .from('library')
                .select('*')
                .order('id', { ascending: true });
            
            if (error) throw error;
            return res.json(data);
        } catch (err) {
            console.error('[DB Error] Fetching library exams:', err.message);
        }
    }
    return res.json(memoryLibrary);
});

// 8. GET Detailed Corrections and Explanations for Exam Volumes
app.get('/api/library/:id/explanations', async (req, res) => {
    const libraryId = parseInt(req.params.id);
    
    if (supabase) {
        try {
            const { data, error } = await supabase
                .from('explanations')
                .select('*')
                .eq('library_id', libraryId)
                .order('id', { ascending: true });
            
            if (error) throw error;
            return res.json(data);
        } catch (err) {
            console.error('[DB Error] Fetching explanations:', err.message);
        }
    }

    // Fallback Memory Filtering
    const filteredExplanations = memoryExplanations.filter(exp => exp.library_id === libraryId);
    return res.json(filteredExplanations);
});

// ----------------------------------------------------
// AI AGENT & RAG DATA & API ROUTES
// ----------------------------------------------------

const memoryRagSources = [
    {
        id: 1,
        book_name: '《多益金色文法聖經》',
        page_number: 82,
        topic: 'Although 與 Despite 的用法差異',
        keywords: ['although', 'despite', 'though', 'in spite of', '多益', '文法'],
        summary: 'Although 後面要接完整句子（主詞+動詞），而 Despite 後面只能接名詞短語或動名詞。',
        detailed_content: '根據官方指南第 82 頁：\n1. Although / Even though / Though 是連接詞 (Conjunctions)，引導讓步狀語從句，後接完整句子（含主詞與動詞）。例如：Although it rained, we went out.\n2. Despite / In spite of 是介係詞 (Prepositions)，後面只能接名詞、代名詞或動名詞 (V-ing)。例如：Despite the rain, we went out.\n因此，若空格後方僅有名詞短語，必須選 Despite而非 Although。'
    },
    {
        id: 2,
        book_name: '《日檢 N3 文法對手書》',
        page_number: 142,
        topic: 'うちに 與 あいだに 的用法對比',
        keywords: ['うちに', 'あいだに', '日檢', 'n3', '文法'],
        summary: 'うちに 強調要在某個狀態改變之前趕快做某事；あいだに 則單純表示在某個時間段內進行某個動作。',
        detailed_content: '根據日檢官方指南第 142 頁：\n1. ～うちに (在...期間之內)：強調「趁著某個狀態還沒有改變，如果不做之後就來不及了」的意圖。例如：熱いうちに食べてください (趁熱快吃，冷了就不好吃)。\n2. ～あいだに (在...期間)：表示「在某個特定的時間段內，進行了某個動作」，不帶有「狀態改變前趕快做」的迫切感。例如：留守のあいだに泥棒が入った (不在家的時候小偷進來了)。\n因此，含有「趁著狀態未變」且有主觀動作的句子中，必須使用 うちに。'
    },
    {
        id: 3,
        book_name: '《商業職場英語詞彙庫》',
        page_number: 58,
        topic: '商業寫作中 implement 的替換字詞',
        keywords: ['implement', 'execute', 'carry out', 'replace', '替換', '多益', '單字'],
        summary: '在商業職場情境中，implement（實施/執行）可以換成 execute 以展現專業的執行力，或 carry out 作為日常事務的表達。',
        detailed_content: '根據商業寫作指南第 58 頁：\n1. implement 是「實施、落實」的意思，常用於計畫、政策、系統的啟用。例如：implement a new policy。\n2. 在職場高級英文中，若想強調「精確、有策略性地完成任務或專案」，換成 execute (執行、遂行) 最有專業職場感。例如：execute the marketing plan。\n3. 若是一般的行政執行，也可以使用片語 carry out 進行口語或公文代換。'
    }
];

// RAG query endpoint
app.get('/api/rag/query', async (req, res) => {
    const q = req.query.q || '';
    const cleanQ = q.trim().toLowerCase();
    
    let matched = null;
    
    if (supabase) {
        try {
            const { data, error } = await supabase.from('rag_sources').select('*');
            if (!error && data) {
                matched = data.find(doc => 
                    doc.topic.toLowerCase().includes(cleanQ) || 
                    doc.book_name.toLowerCase().includes(cleanQ) ||
                    doc.keywords.some(k => cleanQ.includes(k.toLowerCase()) || k.toLowerCase().includes(cleanQ))
                );
            }
        } catch (err) {
            console.error('Supabase RAG query error:', err.message);
        }
    }
    
    if (!matched) {
        matched = memoryRagSources.find(doc => 
            doc.topic.toLowerCase().includes(cleanQ) || 
            doc.book_name.toLowerCase().includes(cleanQ) ||
            doc.keywords.some(k => cleanQ.includes(k.toLowerCase()) || k.toLowerCase().includes(cleanQ))
        );
    }
    
    if (matched) {
        return res.json({ success: true, data: matched });
    } else {
        return res.json({ 
            success: false, 
            message: `抱歉，我翻閱了後台的《多益金色文法聖經》、《日檢 N3 文法對手書》與《商業職場英語詞彙庫》，沒有找到與「${q}」直接相關的權威出處。`,
            fallback_response: `找不到官方書籍出處。不過別擔心，您可以試著問：\n1. "Although" 與 "Despite" 有何差別？\n2. "うちに" 與 "あいだに" 差在哪裡？\n3. "implement" 可以用哪個字換掉？`
        });
    }
});

// AI Agent Status endpoint (learning imbalance nudge + weakness quizzes)
app.get('/api/agent/status', async (req, res) => {
    let profile = memoryProfile;
    if (supabase) {
        try {
            const { data } = await supabase.from('profiles').select('*').eq('id', 'default-user').single();
            if (data) profile = data;
        } catch (e) {}
    }
    
    let explanations = memoryExplanations;
    if (supabase) {
        try {
            const { data } = await supabase.from('explanations').select('*').order('created_at', { ascending: false });
            if (data) explanations = data;
        } catch (e) {}
    }
    
    const causativeErrors = explanations.filter(exp => 
        (exp.error_type && exp.error_type.includes('使役')) || 
        (exp.note && exp.note.includes('使役')) || 
        (exp.question && exp.question.includes('使役'))
    );
    const triggerWeaknessQuiz = causativeErrors.length >= 3;
    
    return res.json({
        success: true,
        nudge: {
            shouldNudge: true,
            message: "你日文變大師了耶！但今天我們要不要分 10 分鐘給多益文法呢？",
            type: "study_imbalance"
        },
        weaknessQuiz: {
            trigger: triggerWeaknessQuiz,
            errorCount: causativeErrors.length,
            topic: "使役動詞",
            questions: [
                {
                    id: 101,
                    language: 'jp',
                    question: '社長は遅刻した社員に、始末書を＿＿＿＿。（使役動詞的正確變化）',
                    options: ['(A) 書かれた', '(B) 書かせた', '(C) 書いてくれた', '(D) 書かせられた'],
                    correct: 1,
                    explanation: '主詞是社長，受動作者是遲到的社員。表示「讓/命令某人做某事」，使用使役動詞「書かせる」的過去式「書かせた」。'
                },
                {
                    id: 102,
                    language: 'jp',
                    question: '子供の時から、私は母に野菜を無理やり＿＿＿＿。（使役被動態的正確變化）',
                    options: ['(A) 食べられた', '(B) 食べさせた', '(C) 食べさせられた', '(D) 食べてくれた'],
                    correct: 2,
                    explanation: '句子結構為「A は B に ... させられる」，表示「被強迫做某事」（使役被動）。「食べる」的使役被動型為「食べさせられる」，過去式為「食べさせられた」。'
                }
            ]
        }
    });
});

// API endpoint to simulate weakness by writing 3 errors to explanations
app.post('/api/agent/simulate-weakness', async (req, res) => {
    const errors = [
        {
            error_type: '錯誤題型：日檢使役動詞',
            question: '1. 先生は学生に宿題をたくさん-------しました。',
            options: ['させ (正解)', 'られ (您的作答)', 'せられ'],
            correct_option: 'A',
            correct_text: 'させ (正解)',
            user_option: 'B',
            user_text: 'られ (您的作答)',
            note: '使役動詞「する」的使役態是「させる」，在此句中接在「先生は学生に...」後，表示老師讓學生做作業。'
        },
        {
            error_type: '錯誤題型：日檢使役動詞',
            question: '2. 母は妹に部屋を掃除-------。',
            options: ['させた (正解)', 'された (您的作答)', 'させたられた'],
            correct_option: 'A',
            correct_text: 'させた (正解)',
            user_option: 'B',
            user_text: 'された (您的作答)',
            note: '使役動詞表示媽媽命令妹妹打掃房間，動詞「掃除する」的使役過去式為「掃除させた」。'
        },
        {
            error_type: '錯誤題型：日檢使役動詞',
            question: '3. 私は彼に英語を話す機会を-------。',
            options: ['与えさせた (正解)', '与えられた (您的作答)', '与えてくれた'],
            correct_option: 'A',
            correct_text: '与えさせた (正解)',
            user_option: 'B',
            user_text: '与えられた (您的作答)',
            note: '「与える」的使役動詞變化為「与えさせる」，過去式為「与えさせた」，表示讓某人有機會做某事。'
        }
    ];

    if (supabase) {
        try {
            await supabase.from('explanations').insert(errors.map(e => ({ ...e, library_id: 1 })));
        } catch (err) {
            console.error('Supabase simulate-weakness error:', err.message);
        }
    }
    
    errors.forEach(e => {
        memoryExplanations.unshift({
            id: Date.now() + Math.random(),
            library_id: 1,
            correct_option: e.correct_option,
            correct_text: e.correct_text,
            user_option: e.user_option,
            user_text: e.user_text,
            ...e
        });
    });
    
    return res.json({ success: true, message: '成功模擬 3 次使役動詞錯誤！' });
});

// API endpoint to reset weakness status (remove mock explanations containing "使役")
app.post('/api/agent/reset-weakness', async (req, res) => {
    if (supabase) {
        try {
            // Delete errors matching error_type or note with "使役"
            await supabase.from('explanations').delete().like('error_type', '%使役%');
        } catch (err) {
            console.error('Supabase reset-weakness error:', err.message);
        }
    }
    
    // Clear from memory cache as well
    for (let i = memoryExplanations.length - 1; i >= 0; i--) {
        const exp = memoryExplanations[i];
        if (
            (exp.error_type && exp.error_type.includes('使役')) ||
            (exp.note && exp.note.includes('使役'))
        ) {
            memoryExplanations.splice(i, 1);
        }
    }
    
    return res.json({ success: true, message: '成功重設使役動詞弱點狀態！' });
});

// Catch-all route to redirect back to homepage
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'Unilang-main', 'index.html'));
});

// Export for Vercel
module.exports = app;

// Start Server only if not in a serverless environment
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`===========================================================`);
        console.log(` UniLang Backend Server is successfully running!`);
        console.log(` Serving Web Client at: http://localhost:${PORT}`);
        console.log(` Environment Mode: ${supabase ? 'SUPABASE CLOUD' : 'LOCAL FALLBACK'}`);
        console.log(`===========================================================`);
    });
}

