// UniLang Integrated Application Logic
window.appState = { 
    targetLanguage: 'en',
    profile: null
};

const templates = {
    sprint: () => `
        <div class="flex-grow pt-8 pb-16 px-container-padding max-w-lg mx-auto w-full flex flex-col items-center">
            <!-- Live Status Indicator -->
            <div class="flex items-center gap-2 mb-8 bg-error-container text-on-error-container px-4 py-1 rounded-full animate-pulse">
                <span class="w-2 h-2 rounded-full bg-error"></span>
                <span class="font-label-sm text-label-sm font-bold">LIVE MATCHMAKING</span>
            </div>
            
            <!-- Central Radar Visualization -->
            <div class="relative w-64 h-64 mb-12 flex items-center justify-center">
                <!-- Radar Circles -->
                <div class="absolute inset-0 border border-outline-variant rounded-full opacity-30"></div>
                <div class="absolute inset-8 border border-outline-variant rounded-full opacity-20"></div>
                <div class="absolute inset-16 border border-outline-variant rounded-full opacity-10"></div>
                
                <!-- Pulsing Wave -->
                <div class="absolute inset-0 border-2 border-primary rounded-full opacity-0" style="animation: radar-pulse 3s infinite;"></div>
                
                <!-- Rotating Scanner -->
                <div class="absolute inset-0 flex items-center justify-center" style="animation: radar-rotate 4s linear infinite;">
                    <div class="w-1/2 h-px radar-line"></div>
                </div>
                
                <!-- Center Identity -->
                <div id="radar-center" class="relative z-10 w-24 h-24 bg-surface-bright rounded-full scanning-glow flex flex-col items-center justify-center border-2 border-primary transition-transform duration-200">
                    <span class="material-symbols-outlined text-primary text-4xl mb-1 fill">travel_explore</span>
                    <span class="font-label-sm text-[10px] text-secondary tracking-widest">FINDING...</span>
                </div>
                
                <!-- Floating Data Particles -->
                <div class="absolute top-4 left-1/4 w-1 h-1 bg-primary rounded-full opacity-60 animate-ping"></div>
                <div class="absolute bottom-8 right-1/4 w-2 h-2 bg-tertiary rounded-full opacity-40 animate-pulse"></div>
            </div>
            
            <!-- Waiting Stats -->
            <div class="w-full space-y-element-gap">
                <h2 id="match-status-text" class="text-center font-headline-md text-headline-md text-primary mb-6 transition-colors duration-300">尋找實力相當的對手...</h2>
                
                <!-- Player Cards -->
                <div class="space-y-3">
                    <!-- User Profile -->
                    <div class="flex items-center justify-between p-4 bg-primary-fixed rounded-xl border border-primary/20 shadow-sm transition-transform active:scale-95 duration-150 cursor-pointer hover:shadow-md">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                                <span class="material-symbols-outlined text-white fill">person</span>
                            </div>
                            <div>
                                <p class="font-bold text-on-primary-fixed">You</p>
                                <p class="text-on-primary-fixed-variant text-[11px] font-label-sm">LV.42 精英學者</p>
                            </div>
                        </div>
                        <div class="text-right">
                            <p class="text-primary font-bold">勝率 68%</p>
                            <div class="flex gap-1 justify-end">
                                <span class="w-1.5 h-1.5 bg-primary rounded-full"></span>
                                <span class="w-1.5 h-1.5 bg-primary rounded-full"></span>
                                <span class="w-1.5 h-1.5 bg-primary rounded-full opacity-20"></span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Opponent 1 -->
                    <div class="flex items-center justify-between p-4 bg-surface-container rounded-xl border border-outline-variant/30 hover:bg-surface-container-high transition-colors cursor-pointer">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center overflow-hidden">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRL54_XnmBFjqCC73sYVVRmWIE-fsJ847__AuFouyjD3YD9Gz4KLNmON8QQ9d2FHgfag3vOqB41S-w3ZZKrNVXNVhdtF92Cr7EfUtjCW4J9AV1rJJid0e4R7t5eeMstUuvHKqnLcsRds6aan7HDRGtGy9tO3IuT2Erqj9xIKwC__aDKTR4ioTzxAKYUMzc_wrhsUIMwKHlcEehkm5GkzW2uUH1iia8zVNFm86HL9a3dOU3C5ATAGr4E_4f7cu1kJQ_r_OpmhKv9SE" alt="台北王小姐" class="w-full h-full object-cover">
                            </div>
                            <div>
                                <p class="font-bold text-on-surface">台北王小姐</p>
                                <p class="text-on-surface-variant text-[11px] font-label-sm">LV.38 閱讀職人</p>
                            </div>
                        </div>
                        <div class="text-right">
                            <p class="text-secondary font-bold">勝率 54%</p>
                            <div class="flex gap-1 justify-end">
                                <span class="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                                <span class="w-1.5 h-1.5 bg-secondary rounded-full opacity-20"></span>
                                <span class="w-1.5 h-1.5 bg-secondary rounded-full opacity-20"></span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Opponent 2 -->
                    <div class="flex items-center justify-between p-4 bg-surface-container rounded-xl border border-outline-variant/30 hover:bg-surface-container-high transition-colors cursor-pointer">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center overflow-hidden">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7tmYBTZwWN8LRf6D-iEZmqrYiRrqJNZfDglZoiCrH9GzMn_ILmrQvz_IoNnYLx7YWiG6Varlp76-MNxiG0PzQlRcM6CNIQ5nYb6EJlEOgjjtud6MR7SAxfxvwreW8TMUteQo7ggQuIFWe1OpTiJqvD4fMqxF-ggk1XPyLTgHhGGhsLOexYbeAb_lQMY6CwjHpEqVRqxHeS6DINv0ULS1UL7crewKbBH_ndkN7w4QJdvPqr5H2fqlK5hVA5nOdxmNHJg_mobtQfEY" alt="台中林學長" class="w-full h-full object-cover">
                            </div>
                            <div>
                                <p class="font-bold text-on-surface">台中林學長</p>
                                <p class="text-on-surface-variant text-[11px] font-label-sm">LV.45 單字魔王</p>
                            </div>
                        </div>
                        <div class="text-right">
                            <p class="text-secondary font-bold">勝率 72%</p>
                            <div class="flex gap-1 justify-end">
                                <span class="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                                <span class="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                                <span class="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Connection Status -->
                <div class="mt-8 flex flex-col items-center gap-4">
                    <div class="w-full h-1 bg-surface-container-low rounded-full overflow-hidden relative">
                        <div class="absolute inset-0 bg-primary w-2/3 animate-[pulse_2s_infinite]"></div>
                    </div>
                    <div class="flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm">
                        <span class="material-symbols-outlined text-[14px]">wifi</span>
                        <span>穩定連接中 - 延遲 14ms</span>
                    </div>
                </div>
            </div>
        </div>
    `,
    
    practice: () => `
        <div class="flex-1 w-full flex flex-col items-center justify-center text-center px-4">
            <!-- Header Section -->
            <div class="mb-section-margin pt-4">
                <p class="text-primary font-label-sm tracking-widest mb-2">PRACTICE MODE</p>
                <h2 class="font-headline-md text-headline-md text-on-surface mb-2">${window.appState.targetLanguage === 'en' ? 'TOEIC Section 5' : window.appState.targetLanguage === 'jp' ? 'JLPT N2 文法' : 'TOPIK 閱讀'}</h2>
                <div class="w-12 h-1 bg-primary mx-auto rounded-full"></div>
            </div>
            
            <!-- Info Cards (Asymmetric/Bento Style) -->
            <div class="grid grid-cols-2 gap-gutter w-full max-w-lg mx-auto mb-section-margin">
                <!-- Time Card -->
                <div class="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl custom-shadow flex flex-col items-center justify-center aspect-square transition-transform hover:-translate-y-1">
                    <div class="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center mb-4">
                        <span class="material-symbols-outlined text-primary text-[32px]">timer</span>
                    </div>
                    <p class="text-label-sm text-on-surface-variant font-label-sm">預估時間</p>
                    <p class="font-display-lg text-display-lg text-primary">15:00</p>
                </div>
                
                <!-- Question Count Card -->
                <div class="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl custom-shadow flex flex-col items-center justify-center aspect-square transition-transform hover:-translate-y-1">
                    <div class="w-16 h-16 rounded-full bg-tertiary-fixed flex items-center justify-center mb-4">
                        <span class="material-symbols-outlined text-tertiary text-[32px]">description</span>
                    </div>
                    <p class="text-label-sm text-on-surface-variant font-label-sm">測驗題目</p>
                    <p class="font-display-lg text-display-lg text-tertiary">10題</p>
                </div>
            </div>
            
            <!-- Instructions Section -->
            <div class="w-full max-w-lg mx-auto bg-white rounded-xl border border-dashed border-outline-variant p-6 mb-section-margin text-left relative">
                <div class="absolute -top-3 left-6 bg-background px-3">
                    <span class="text-label-sm font-bold text-primary">測驗說明</span>
                </div>
                <ul class="space-y-4">
                    <li class="flex items-start gap-3">
                        <span class="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <p class="text-body-md text-on-surface-variant">
                            本單元為 <span class="highlighter font-bold">句子填空</span>，主要考察文法架構與詞彙運用。
                        </p>
                    </li>
                    <li class="flex items-start gap-3">
                        <span class="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <p class="text-body-md text-on-surface-variant">
                            計時開始後，中途可暫停，但建議模擬真實環境一次完成。
                        </p>
                    </li>
                    <li class="flex items-start gap-3">
                        <span class="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <p class="text-body-md text-on-surface-variant">
                            完成後系統將自動生成「數位批改卡」，顯示詳細解析。
                        </p>
                    </li>
                </ul>
            </div>
            
            <!-- Action Button -->
            <div class="w-full max-w-lg mx-auto pb-8">
                <button onclick="window.app.navigate('quiz')" class="w-full py-4 bg-primary text-on-primary rounded-xl font-headline-md text-headline-md shadow-lg active:scale-95 transition-all duration-200 flex items-center justify-center gap-3 group">
                    準備好了，開始答題！
                    <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
                <p class="mt-4 text-label-sm text-outline font-label-sm">
                    深呼吸，放鬆心情。好的開始是成功的一半。
                </p>
            </div>
        </div>
    `,
    
    quiz: () => `
        <div class="w-full max-w-lg mx-auto px-4 flex flex-col min-h-[calc(100vh-140px)]">
            <!-- Header Progress -->
            <div class="flex justify-between items-center mb-6 pt-4">
                <button onclick="window.app.navigate('practice')" class="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container">
                    <span class="material-symbols-outlined text-2xl">close</span>
                </button>
                <div class="flex-grow mx-4">
                    <div class="h-2 w-full bg-surface-container rounded-full overflow-hidden shadow-inner">
                        <div class="h-full bg-primary transition-all duration-500" style="width: 10%" id="quiz-progress-bar"></div>
                    </div>
                </div>
                <span class="font-bold text-primary font-label-sm bg-primary-fixed px-3 py-1 rounded-full shadow-sm" id="quiz-progress-text">1 / 10</span>
            </div>
            
            <!-- Question Canvas -->
            <div class="flex-grow flex flex-col">
                <div class="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl shadow-sm paper-texture mb-6 relative">
                    <!-- Binder Rings Illusion -->
                    <div class="w-full h-3 binder-rings border-b border-dashed border-outline-variant opacity-20 absolute top-0 left-0" style="background-size: 30px 100%; background-image: radial-gradient(circle, #717977 1px, transparent 2px);"></div>
                    
                    <div class="mt-4" id="quiz-question-container">
                        <!-- Content injected via JS -->
                        <div class="p-8 text-center text-outline italic animate-pulse">載入題目中...</div>
                    </div>
                </div>
                
                <!-- Options -->
                <div class="space-y-4 flex-grow" id="quiz-options-container">
                    <!-- Options injected via JS -->
                </div>
            </div>
            
            <!-- Bottom Action -->
            <div class="mt-6 pb-8 pt-4 border-t border-dashed border-outline-variant flex justify-end">
                <button id="quiz-next-btn" class="w-full py-4 bg-surface-container-high text-outline rounded-xl font-headline-md text-lg transition-all duration-200 cursor-not-allowed flex items-center justify-center gap-2" disabled>
                    <span>下一題</span>
                    <span class="material-symbols-outlined">arrow_forward</span>
                </button>
            </div>
        </div>
    `,
    
    review: () => `
        <div class="w-full px-4">
            <!-- Search and Action Bar -->
            <div class="flex flex-col md:flex-row gap-4 mb-section-margin">
                <div class="relative flex-grow">
                    <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
                    <input type="text" id="vocabulary-search-input" placeholder="搜尋您的單字筆記..." class="w-full pl-10 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none">
                </div>
                <button onclick="window.app.showAddWordModal()" class="bg-primary text-on-primary px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-sm active:scale-95 duration-150">
                    <span class="material-symbols-outlined">add</span>
                    <span class="font-bold">新增單字</span>
                </button>
            </div>
            
            <!-- Digital Notebook Canvas -->
            <div class="relative bg-surface-container-lowest rounded-2xl shadow-sm overflow-hidden border border-outline-variant min-h-[600px] paper-texture flex mb-8">
                <!-- Binder Rings Illusion -->
                <div class="w-8 binder-rings border-r border-dashed border-outline-variant opacity-30 h-full absolute left-0 top-0"></div>
                
                <div class="flex-grow pl-12 pr-container-padding py-8">
                    <div class="flex items-center justify-between mb-8">
                        <h2 class="font-display-lg text-display-lg text-tertiary flex items-center gap-2">
                            <span class="material-symbols-outlined fill text-[28px]">book</span>
                            Vocabulary List
                        </h2>
                        <span class="text-label-sm font-label-sm text-outline px-3 py-1 border border-outline-variant rounded-full italic">Page 1 of 1</span>
                    </div>
                    
                    <!-- Word List (Dynamically Injected) -->
                    <div id="vocabulary-list" class="space-y-gutter">
                        <div class="p-8 text-center text-outline italic animate-pulse">單字筆記載入中...</div>
                    </div>
                </div>
            </div>
            
            <!-- Correction Card Sidebar (Decorative Visual Anchor) -->
            <div class="mt-section-margin bg-error-container/30 border border-error/20 p-6 rounded-2xl relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div class="absolute top-2 right-4 text-error opacity-20 rotate-12">
                    <span class="material-symbols-outlined text-6xl">check_circle</span>
                </div>
                <h4 class="font-headline-md text-headline-md text-error mb-2 flex items-center gap-2">
                    <span class="material-symbols-outlined">error</span>
                    複習提醒
                </h4>
                <p class="text-on-error-container font-correction-style text-correction-style">
                    您有 5 個單字已經超過 3 天未複習。研究顯示適時的回想能顯著提升記憶留存。
                </p>
                <button onclick="window.app.navigate('practice')" class="mt-4 text-error font-bold flex items-center gap-1 hover:underline">
                    立即進行測驗 <span class="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
            </div>
        </div>
        
        <!-- Add Word Modal (Hidden by default) -->
        <div id="add-word-modal" class="fixed inset-0 bg-on-background/50 backdrop-blur-sm z-[100] hidden flex items-center justify-center opacity-0 transition-opacity duration-300">
            <div class="bg-surface-container-lowest p-8 rounded-2xl shadow-xl border border-outline-variant w-full max-w-md transform scale-95 transition-transform duration-300 mx-4" id="add-word-modal-content">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="font-display-lg text-2xl text-primary flex items-center gap-2">
                        <span class="material-symbols-outlined fill">add_circle</span>
                        新增單字筆記
                    </h3>
                    <button onclick="window.app.closeAddWordModal()" class="text-on-surface-variant hover:text-error transition-colors p-1 rounded-full hover:bg-surface-container">
                        <span class="material-symbols-outlined">close</span>
                    </button>
                </div>
                
                <div class="space-y-4 text-left">
                    <div>
                        <label class="block text-label-sm font-label-sm text-secondary mb-1">單字 (Vocabulary)</label>
                        <input type="text" id="new-word-input" class="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="例如: Serendipity">
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-label-sm font-label-sm text-secondary mb-1">詞性 (Part of Speech)</label>
                            <select id="new-word-pos" class="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary outline-none text-on-surface">
                                <option value="Noun">名詞 (Noun)</option>
                                <option value="Verb">動詞 (Verb)</option>
                                <option value="Adj.">形容詞 (Adj.)</option>
                                <option value="Adv.">副詞 (Adv.)</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-label-sm font-label-sm text-secondary mb-1">發音 (Pronunciation)</label>
                            <input type="text" id="new-word-pron" class="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary outline-none" placeholder="/ˌser.ənˈdɪp.ə.ti/">
                        </div>
                    </div>
                    <div>
                        <label class="block text-label-sm font-label-sm text-secondary mb-1">中文釋義 (Meaning)</label>
                        <input type="text" id="new-word-meaning" class="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary outline-none" placeholder="機緣巧合，意外發現">
                    </div>
                    <div>
                        <label class="block text-label-sm font-label-sm text-secondary mb-1">例句 (Example Sentence)</label>
                        <textarea id="new-word-sentence" class="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary outline-none resize-none" rows="2" placeholder="It was pure serendipity that we met..."></textarea>
                    </div>
                </div>
                
                <div class="mt-8 flex gap-3 justify-end">
                    <button onclick="window.app.closeAddWordModal()" class="px-6 py-3 border border-outline-variant text-on-surface-variant rounded-xl hover:bg-surface-container font-bold transition-colors">
                        取消
                    </button>
                    <button onclick="window.app.saveNewWord()" class="px-6 py-3 bg-primary text-on-primary rounded-xl font-bold shadow-sm hover:opacity-90 active:scale-95 transition-all">
                        儲存單字
                    </button>
                </div>
            </div>
        </div>
    `,
    
    library: () => `
        <div class="w-full px-4">
            <!-- Header Section -->
            <section class="mb-section-margin">
                <h2 class="font-display-lg text-display-lg text-primary mb-2">全真題庫精選</h2>
                <p class="text-on-surface-variant font-body-md">精選歷年高頻考點，模擬真實考試節奏與環境。</p>
            </section>
            
            <!-- Exam Paper Stack Layout (Dynamically Injected) -->
            <div id="library-container" class="relative space-y-12">
                <div class="p-8 text-center text-outline italic animate-pulse">真題試卷載入中...</div>
            </div>
            
            <!-- Correction Style Hint -->
            <div class="mt-24 p-6 bg-tertiary-fixed rounded-xl border border-dashed border-tertiary-container relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div class="absolute -right-4 -bottom-4 opacity-10">
                    <span class="material-symbols-outlined text-[120px]">edit_note</span>
                </div>
                <h4 class="font-headline-md text-primary mb-2 flex items-center gap-2">
                    <span class="material-symbols-outlined">lightbulb</span>
                    學習小撇步
                </h4>
                <p class="text-on-tertiary-fixed font-correction-style italic text-lg leading-relaxed">
                    「在模擬考後 24 小時內完成訂正，能提升 40% 的記憶留存率。利用系統的紅筆批改模式，專注於弱點分析。」
                </p>
            </div>
        </div>
        
        <!-- Explanation Modal (Hidden by default) -->
        <div id="explanation-modal" class="fixed inset-0 bg-on-background/50 backdrop-blur-sm z-[100] hidden flex items-center justify-center opacity-0 transition-opacity duration-300">
            <div class="bg-surface-container-lowest p-8 rounded-2xl shadow-xl border border-outline-variant w-full max-w-2xl transform scale-95 transition-transform duration-300 mx-4 max-h-[85vh] flex flex-col" id="explanation-modal-content">
                <div class="flex justify-between items-center mb-6 shrink-0">
                    <h3 class="font-display-lg text-2xl text-primary flex items-center gap-2">
                        <span class="material-symbols-outlined fill text-error">edit_note</span>
                        模擬真題考卷詳解
                    </h3>
                    <button onclick="window.app.closeExplanationModal()" class="text-on-surface-variant hover:text-error transition-colors p-1 rounded-full hover:bg-surface-container">
                        <span class="material-symbols-outlined">close</span>
                    </button>
                </div>
                
                <!-- Dynamic questions container -->
                <div id="explanation-modal-list" class="flex-1 overflow-y-auto pr-2 space-y-6 text-left relative">
                    <div class="p-8 text-center text-outline italic animate-pulse">詳解資料加載中...</div>
                </div>
            </div>
        </div>
    `,
    
    profile: () => {
        const profile = window.appState.profile || {};
        return `
            <div class="w-full space-y-section-margin px-4">
                <!-- User Profile Header Section -->
                <section class="flex flex-col md:flex-row items-center md:items-start gap-6 bg-surface-container-lowest p-6 rounded-xl custom-shadow border border-[#E0EAE5]">
                    <div class="relative group cursor-pointer">
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZ-YfureyaoIrf7CzLea4NtIsQP5gqBR_r5L2Fu1dEnP7Dm6nu0NJKdT17Azd2C3AJdnuGtzuZZCRG2em5jqSfq2CRjNAWWMfNy9nqKqkgGMOD-9C1i5OA3DwwCC-vKeJ-ASOEO3Xgs0ehytm9QnRKuHkClVpa5-3gbipTZ6PP5LcPkV5eU4jjtbYw6AGMNgjZC8zEKjN0txQIQvxMlfYfVXJyWsJS9Tvgyoq371pxtZaVQiL2aBh3qijytiNrRdCx5sCxgB6XagI" alt="User Profile" class="w-24 h-24 rounded-full border-4 border-primary-fixed object-cover group-hover:border-primary transition-colors">
                        <div class="absolute bottom-0 right-0 bg-primary text-on-primary rounded-full p-1 border-2 border-white shadow-sm">
                            <span class="material-symbols-outlined text-[16px] fill">verified</span>
                        </div>
                    </div>
                    
                    <div class="flex-1 w-full space-y-4">
                        <div class="text-center md:text-left">
                            <h2 class="font-display-lg text-display-lg text-primary">${profile.username || 'Alex Chen'}</h2>
                            <p class="text-on-surface-variant font-label-sm tracking-wide mt-1">學習天數：<span class="font-bold text-primary">${profile.study_days || 0}</span> 天</p>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-dashed border-outline-variant">
                            <!-- Progress TOEIC -->
                            <div class="space-y-1">
                                <div class="flex justify-between items-center text-label-sm">
                                    <span class="text-on-secondary-container font-medium">TOEIC Target</span>
                                    <span class="text-primary font-bold">${profile.toeic_progress || 0}%</span>
                                </div>
                                <div class="h-2 w-full bg-surface-container rounded-full overflow-hidden shadow-inner">
                                    <div class="h-full bg-primary transition-all duration-1000 w-0" id="progress-toeic"></div>
                                </div>
                            </div>
                            
                            <!-- Progress JLPT -->
                            <div class="space-y-1">
                                <div class="flex justify-between items-center text-label-sm">
                                    <span class="text-on-secondary-container font-medium">JLPT N2</span>
                                    <span class="text-tertiary font-bold">${profile.jlpt_progress || 0}%</span>
                                </div>
                                <div class="h-2 w-full bg-surface-container rounded-full overflow-hidden shadow-inner">
                                    <div class="h-full bg-tertiary transition-all duration-1000 w-0" id="progress-jlpt"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                
                <!-- Analysis & Stats Grid -->
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <!-- Radar Chart (Central Analysis) -->
                    <section class="lg:col-span-7 bg-surface-container-lowest p-6 rounded-xl border border-[#E0EAE5] custom-shadow flex flex-col items-center hover:shadow-md transition-shadow">
                        <div class="w-full flex justify-between items-center mb-6 border-b border-dashed border-outline-variant pb-4">
                            <h3 class="font-headline-md text-headline-md text-primary flex items-center gap-2">
                                <span class="material-symbols-outlined fill">analytics</span> 戰力分析
                            </h3>
                            <span class="text-label-sm text-on-surface-variant bg-surface-container px-3 py-1 rounded-full shadow-sm">每週更新</span>
                        </div>
                        
                        <div class="relative w-full aspect-square max-w-[320px]">
                            <!-- Radar Chart SVG -->
                            <svg class="w-full h-full overflow-visible" viewbox="0 0 100 100">
                                <!-- Grid circles/polygons -->
                                <polygon class="radar-grid" points="50,10 88,38 73,83 27,83 12,38" fill="none" stroke="#c1c8c6" stroke-dasharray="2 2"></polygon>
                                <polygon class="radar-grid" points="50,23 76,43 66,74 34,74 24,43" fill="none" stroke="#c1c8c6" stroke-dasharray="2 2"></polygon>
                                <polygon class="radar-grid" points="50,37 64,47 59,64 41,64 36,47" fill="none" stroke="#c1c8c6" stroke-dasharray="2 2"></polygon>
                                
                                <!-- Data Area with animation -->
                                <polygon class="radar-area" id="radar-polygon" points="50,50 50,50 50,50 50,50 50,50" fill="#c9e9e3" fill-opacity="0.6" stroke="#324f4a" stroke-width="2" style="transition: all 1s ease-out;"></polygon>
                                
                                <!-- Labels -->
                                <text class="text-[6px] fill-on-surface-variant font-medium" text-anchor="middle" x="50" y="5">聽力測驗</text>
                                <text class="text-[6px] fill-on-surface-variant font-medium" text-anchor="start" x="93" y="38">語法運用</text>
                                <text class="text-[6px] fill-on-surface-variant font-medium" text-anchor="middle" x="75" y="90">核心字彙</text>
                                <text class="text-[6px] fill-on-surface-variant font-medium" text-anchor="middle" x="25" y="90">閱讀速度</text>
                                <text class="text-[6px] fill-on-surface-variant font-medium" text-anchor="end" x="7" y="38">長句理解</text>
                            </svg>
                        </div>
                        
                        <div class="mt-4 paper-dashed-border w-full pb-4">
                            <p class="text-body-md text-on-surface-variant italic leading-relaxed text-center">「你在<span class="text-primary font-bold bg-primary-fixed px-1 rounded mx-1">聽力</span>方面的進度顯著，建議多加強<span class="text-tertiary font-bold bg-tertiary-fixed px-1 rounded mx-1">閱讀速度</span>訓練。」</p>
                        </div>
                    </section>
                    
                    <!-- 2x2 Stats -->
                    <section class="lg:col-span-5 grid grid-cols-2 gap-4">
                        <!-- Stat 1 -->
                        <div class="bg-primary-fixed p-6 rounded-xl flex flex-col justify-between hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-pointer border border-primary/10">
                            <span class="material-symbols-outlined text-primary mb-4">auto_stories</span>
                            <div>
                                <p class="text-display-lg font-display-lg text-on-primary-fixed">${(profile.total_quizzes || 0).toLocaleString()}</p>
                                <p class="text-label-sm text-on-primary-fixed-variant tracking-wide">總刷題數</p>
                            </div>
                        </div>
                        
                        <!-- Stat 2 -->
                        <div class="bg-tertiary-fixed p-6 rounded-xl flex flex-col justify-between hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-pointer border border-tertiary/10">
                            <span class="material-symbols-outlined text-tertiary mb-4">menu_book</span>
                            <div>
                                <p class="text-display-lg font-display-lg text-on-tertiary-fixed">${(profile.mastered_words || 0).toLocaleString()}</p>
                                <p class="text-label-sm text-on-tertiary-fixed-variant tracking-wide">已掌握單字</p>
                            </div>
                        </div>
                        
                        <!-- Stat 3 -->
                        <div class="bg-secondary-container p-6 rounded-xl flex flex-col justify-between hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-pointer border border-secondary/10">
                            <span class="material-symbols-outlined text-secondary mb-4">trending_up</span>
                            <div>
                                <p class="text-display-lg font-display-lg text-on-secondary-container">${profile.global_percentile || 0}%</p>
                                <p class="text-label-sm text-on-secondary-fixed-variant tracking-wide">超越全球考生</p>
                            </div>
                        </div>
                        
                        <!-- Stat 4 -->
                        <div class="bg-surface-container-high p-6 rounded-xl flex flex-col justify-between hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-pointer border border-outline-variant/30">
                            <span class="material-symbols-outlined text-primary mb-4 fill">emoji_events</span>
                            <div>
                                <p class="text-display-lg font-display-lg text-on-surface">${profile.trophies || 0}</p>
                                <p class="text-label-sm text-on-surface-variant tracking-wide">獲得獎盃</p>
                            </div>
                        </div>
                    </section>
                </div>
                
                <!-- Function Menu Cards -->
                <section class="space-y-4">
                    <h3 class="font-headline-md text-headline-md text-primary px-2 border-l-4 border-primary">功能選單</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <!-- Card 1 -->
                        <div onclick="window.app.showToast('學習日誌詳細數據讀取中... 此功能即將開放！', 'history_edu')" class="group flex items-center gap-4 bg-surface-container-lowest p-5 rounded-xl border border-outline-variant hover:bg-surface-container-low transition-colors cursor-pointer active:scale-95 duration-150 shadow-sm hover:shadow-md">
                            <div class="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <span class="material-symbols-outlined text-primary">history_edu</span>
                            </div>
                            <div class="flex-1">
                                <h4 class="font-bold text-on-surface text-lg">學習日誌</h4>
                                <p class="text-label-sm text-on-surface-variant">查看過往測驗的詳細分佈</p>
                            </div>
                            <span class="material-symbols-outlined text-outline group-hover:translate-x-1 group-hover:text-primary transition-all">chevron_right</span>
                        </div>
                        
                        <!-- Card 2 -->
                        <div onclick="window.app.navigate('review')" class="group flex items-center gap-4 bg-surface-container-lowest p-5 rounded-xl border border-outline-variant hover:bg-surface-container-low transition-colors cursor-pointer active:scale-95 duration-150 shadow-sm hover:shadow-md">
                            <div class="w-12 h-12 bg-tertiary-fixed rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <span class="material-symbols-outlined text-tertiary">error</span>
                            </div>
                            <div class="flex-1">
                                <h4 class="font-bold text-on-surface text-lg">錯題本</h4>
                                <p class="text-label-sm text-on-surface-variant"><span class="font-bold text-error">24</span> 個待複習的關鍵難點</p>
                            </div>
                            <span class="material-symbols-outlined text-outline group-hover:translate-x-1 group-hover:text-primary transition-all">chevron_right</span>
                        </div>
                        
                        <!-- Card 3 -->
                        <div onclick="window.app.showToast('您目前已解鎖 12 個獎章！詳細畫廊即將開放。', 'workspace_premium')" class="group flex items-center gap-4 bg-surface-container-lowest p-5 rounded-xl border border-outline-variant hover:bg-surface-container-low transition-colors cursor-pointer active:scale-95 duration-150 shadow-sm hover:shadow-md">
                            <div class="w-12 h-12 bg-secondary-fixed rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <span class="material-symbols-outlined text-on-secondary-fixed-variant">workspace_premium</span>
                            </div>
                            <div class="flex-1">
                                <h4 class="font-bold text-on-surface text-lg">成就獎章</h4>
                                <p class="text-label-sm text-on-surface-variant">解鎖更多學習里程碑</p>
                            </div>
                            <span class="material-symbols-outlined text-outline group-hover:translate-x-1 group-hover:text-primary transition-all">chevron_right</span>
                        </div>
                        
                        <!-- Card 4 -->
                        <div onclick="window.app.showSettingsModal()" class="group flex items-center gap-4 bg-surface-container-lowest p-5 rounded-xl border border-outline-variant hover:bg-surface-container-low transition-colors cursor-pointer active:scale-95 duration-150 shadow-sm hover:shadow-md">
                            <div class="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <span class="material-symbols-outlined text-primary">settings</span>
                            </div>
                            <div class="flex-1">
                                <h4 class="font-bold text-on-surface text-lg">個人設定</h4>
                                <p class="text-label-sm text-on-surface-variant">帳號管理與目標語系更換</p>
                            </div>
                            <span class="material-symbols-outlined text-outline group-hover:translate-x-1 group-hover:text-primary transition-all">chevron_right</span>
                        </div>
                    </div>
                </section>
            </div>
            
            <!-- Settings Modal -->
            <div id="settings-modal" class="fixed inset-0 bg-on-background/50 backdrop-blur-sm z-[100] hidden flex items-center justify-center opacity-0 transition-opacity duration-300">
                <div class="bg-surface-container-lowest p-8 rounded-2xl shadow-xl border border-outline-variant w-full max-w-md transform scale-95 transition-transform duration-300 mx-4" id="settings-modal-content">
                    <div class="flex justify-between items-center mb-6">
                        <h3 class="font-display-lg text-2xl text-primary flex items-center gap-2">
                            <span class="material-symbols-outlined fill">settings</span>
                            個人設定
                        </h3>
                        <button onclick="window.app.closeSettingsModal()" class="text-on-surface-variant hover:text-error transition-colors p-1 rounded-full hover:bg-surface-container">
                            <span class="material-symbols-outlined">close</span>
                        </button>
                    </div>
                    
                    <div class="space-y-6 text-left">
                        <!-- Target Language -->
                        <div>
                            <h4 class="font-bold text-on-surface mb-3 flex items-center gap-2">
                                <span class="material-symbols-outlined text-outline text-sm">language</span>
                                目標語系設定
                            </h4>
                            <select id="target-language-select" class="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary outline-none text-on-surface">
                                <option value="en" ${window.appState.targetLanguage === 'en' ? 'selected' : ''}>English (TOEIC)</option>
                                <option value="jp" ${window.appState.targetLanguage === 'jp' ? 'selected' : ''}>日本語 (JLPT)</option>
                                <option value="kr" ${window.appState.targetLanguage === 'kr' ? 'selected' : ''}>한국어 (TOPIK)</option>
                            </select>
                        </div>
                        
                        <!-- Notifications -->
                        <div>
                            <h4 class="font-bold text-on-surface mb-3 flex items-center gap-2">
                                <span class="material-symbols-outlined text-outline text-sm">notifications</span>
                                通知設定
                            </h4>
                            <label class="flex items-center justify-between p-3 border border-outline-variant rounded-xl cursor-pointer hover:bg-surface-container-low transition-colors mb-2">
                                <span class="text-body-md text-on-surface">每日學習提醒</span>
                                <input type="checkbox" id="daily-reminder-checkbox" ${profile.daily_reminder ? 'checked' : ''} class="w-5 h-5 accent-primary rounded border-outline-variant">
                            </label>
                            <label class="flex items-center justify-between p-3 border border-outline-variant rounded-xl cursor-pointer hover:bg-surface-container-low transition-colors">
                                <span class="text-body-md text-on-surface">新題庫上架通知</span>
                                <input type="checkbox" id="new-content-checkbox" ${profile.new_content_notification ? 'checked' : ''} class="w-5 h-5 accent-primary rounded border-outline-variant">
                            </label>
                        </div>
                        
                        <!-- Danger Zone -->
                        <div class="pt-4 border-t border-dashed border-outline-variant">
                            <button class="w-full py-3 border border-error text-error rounded-xl font-bold hover:bg-error-container transition-colors">
                                登出帳號
                            </button>
                        </div>
                    </div>
                    
                    <div class="mt-6 flex justify-end">
                        <button onclick="window.app.saveSettings()" class="px-8 py-3 bg-primary text-on-primary rounded-xl font-bold shadow-sm hover:opacity-90 active:scale-95 transition-all">
                            儲存變更
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
};

let currentQuizIndex = 0;
let quizAnswers = [];

const controllers = {
    sprint: () => {
        // Simulated Matching Timer Interaction
        const statusText = document.getElementById('match-status-text');
        const radarCenter = document.getElementById('radar-center');
        
        if (statusText && radarCenter) {
            setTimeout(() => {
                statusText.innerText = "匹配成功！準備進入測驗...";
                statusText.classList.remove('text-primary');
                statusText.classList.add('text-tertiary', 'font-bold');
                
                radarCenter.classList.add('scale-110', 'bg-tertiary-fixed', 'border-tertiary');
                radarCenter.classList.remove('bg-surface-bright', 'border-primary');
                radarCenter.querySelector('span:last-child').innerText = 'MATCHED';
                radarCenter.querySelector('span:last-child').classList.add('text-tertiary');
                radarCenter.querySelector('span.material-symbols-outlined').innerText = 'handshake';
                radarCenter.querySelector('span.material-symbols-outlined').classList.add('text-tertiary');
                
                // Navigate to quiz after a short delay
                setTimeout(() => {
                    if(window.app && window.app.currentRoute === 'sprint') {
                        window.app.navigate('quiz');
                    }
                }, 1500);
            }, 3000);
        }
    },
    
    practice: () => {},
    
    quiz: async () => {
        // Reset state when opening quiz
        currentQuizIndex = 0;
        quizAnswers = [];
        
        const qContainer = document.getElementById('quiz-question-container');
        const optContainer = document.getElementById('quiz-options-container');
        const nextBtn = document.getElementById('quiz-next-btn');
        const pBar = document.getElementById('quiz-progress-bar');
        const pText = document.getElementById('quiz-progress-text');
        
        let currentData = [];
        try {
            // Fetch questions from backend dynamically based on current language
            const res = await fetch(`/api/quizzes?lang=${window.appState.targetLanguage}`);
            currentData = await res.json();
        } catch (err) {
            console.error('Failed to fetch quizzes:', err);
            if (qContainer) qContainer.innerHTML = `<div class="p-8 text-center text-error font-bold">載入題目出錯，請確認後端連線！</div>`;
            return;
        }

        if (currentData.length === 0) {
            if (qContainer) qContainer.innerHTML = `<div class="p-8 text-center text-outline italic">此語系目前沒有題庫資料。</div>`;
            return;
        }
        
        const renderQuestion = () => {
            const data = currentData[currentQuizIndex];
            
            pText.innerText = `${currentQuizIndex + 1} / ${currentData.length}`;
            pBar.style.width = `${((currentQuizIndex + 1) / currentData.length) * 100}%`;
            
            qContainer.innerHTML = `
                <span class="text-label-sm text-secondary bg-secondary-container px-2 py-1 rounded font-bold mb-4 inline-block">Question ${currentQuizIndex + 1}</span>
                <p class="text-headline-md font-body-md text-on-surface leading-relaxed">${data.question}</p>
            `;
            
            optContainer.innerHTML = data.options.map((opt, i) => `
                <button data-index="${i}" class="quiz-option w-full p-4 text-left border border-outline-variant rounded-xl bg-surface-container-lowest hover:bg-surface-container-low transition-all duration-200 text-body-md text-on-surface font-medium active:scale-[0.98] flex items-center justify-between group">
                    <span>${opt}</span>
                    <span class="material-symbols-outlined text-outline group-hover:text-primary transition-colors icon-check">radio_button_unchecked</span>
                </button>
            `).join('');
            
            // Disable next button initially
            nextBtn.disabled = true;
            nextBtn.classList.remove('bg-primary', 'text-on-primary', 'shadow-md', 'hover:opacity-90');
            nextBtn.classList.add('bg-surface-container-high', 'text-outline', 'cursor-not-allowed');
            
            // Add click events to options
            const options = document.querySelectorAll('.quiz-option');
            let selectedIndex = -1;
            
            options.forEach(opt => {
                opt.addEventListener('click', (e) => {
                    const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                    selectedIndex = idx;
                    
                    // Reset all
                    options.forEach(o => {
                        o.classList.remove('bg-primary-fixed', 'border-primary', 'shadow-sm');
                        o.classList.add('bg-surface-container-lowest', 'border-outline-variant');
                        const icon = o.querySelector('.icon-check');
                        icon.innerText = 'radio_button_unchecked';
                        icon.classList.remove('fill', 'text-primary');
                    });
                    
                    // Highlight selected
                    e.currentTarget.classList.add('bg-primary-fixed', 'border-primary', 'shadow-sm');
                    e.currentTarget.classList.remove('bg-surface-container-lowest');
                    const selectedIcon = e.currentTarget.querySelector('.icon-check');
                    selectedIcon.innerText = 'radio_button_checked';
                    selectedIcon.classList.add('fill', 'text-primary');
                    
                    // Enable Next button
                    nextBtn.disabled = false;
                    nextBtn.classList.add('bg-primary', 'text-on-primary', 'shadow-md', 'hover:opacity-90', 'cursor-pointer');
                    nextBtn.classList.remove('bg-surface-container-high', 'text-outline', 'cursor-not-allowed');
                });
            });
            
            // Next button logic
            nextBtn.onclick = async () => {
                if (selectedIndex !== -1) {
                    quizAnswers.push(selectedIndex);
                    if (currentQuizIndex < currentData.length - 1) {
                        currentQuizIndex++;
                        renderQuestion();
                    } else {
                        // Finish Quiz -> Submit results to backend
                        try {
                            await fetch('/api/quizzes/submit', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ answers: quizAnswers })
                            });
                            
                            // Re-fetch profile to update total_quizzes score count dynamically
                            const profileRes = await fetch('/api/profile');
                            window.appState.profile = await profileRes.json();
                        } catch (err) {
                            console.error('Failed to submit quiz results:', err);
                        }
                        
                        window.app.navigate('practice');
                        alert("測驗完成！系統即將為您生成數位批改卡。");
                    }
                }
            };
        };
        
        renderQuestion();
    },
    
    review: async () => {
        const listEl = document.getElementById('vocabulary-list');
        const searchInput = document.getElementById('vocabulary-search-input');
        
        let words = [];
        try {
            const res = await fetch('/api/vocabulary');
            words = await res.json();
        } catch (err) {
            console.error('Failed to fetch vocabulary list:', err);
            if (listEl) listEl.innerHTML = `<div class="p-8 text-center text-error font-bold">載入單字本失敗！</div>`;
            return;
        }

        const renderWords = (filteredWords) => {
            if (!listEl) return;
            
            if (filteredWords.length === 0) {
                listEl.innerHTML = `
                    <div class="p-12 text-center text-outline italic">
                        沒有找到符合的單字筆記
                    </div>
                `;
                return;
            }

            listEl.innerHTML = filteredWords.map(w => `
                <div class="group p-4 rounded-xl border border-transparent hover:border-outline-variant hover:bg-surface-container-low transition-all cursor-pointer">
                    <div class="flex items-start justify-between mb-2">
                        <div>
                            <h3 class="font-display-lg text-display-lg text-primary">${w.word}</h3>
                            <div class="flex gap-2 mt-1">
                                <span class="bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded text-label-sm font-label-sm">${w.pos}</span>
                                <span class="text-outline text-label-sm font-label-sm self-center">${w.pron || ''}</span>
                            </div>
                        </div>
                        <button class="p-2 text-outline hover:text-primary transition-colors hover:bg-surface-container rounded-full" onclick="event.stopPropagation(); window.app.showToast('發音撥放中...', 'volume_up')">
                            <span class="material-symbols-outlined">volume_up</span>
                        </button>
                    </div>
                    <p class="text-on-surface-variant italic mb-2">${w.meaning}</p>
                    <p class="text-body-md border-l-2 border-primary-fixed pl-3 text-secondary">
                        ${w.sentence || ''}
                    </p>
                    ${w.association_ja ? `
                    <div class="mt-3 flex flex-wrap gap-2 text-xs">
                        <span class="bg-tertiary-fixed text-on-tertiary-fixed px-2.5 py-1 rounded-lg flex items-center gap-1.5 font-medium border border-tertiary/10">
                            <span class="font-bold text-[9px] bg-tertiary text-on-tertiary px-1 rounded">日</span> ${w.association_ja} <span class="opacity-60 italic text-[10px]">${w.association_ja_pron || ''}</span>
                        </span>
                        <span class="bg-secondary-fixed text-on-secondary-fixed px-2.5 py-1 rounded-lg flex items-center gap-1.5 font-medium border border-secondary/10">
                            <span class="font-bold text-[9px] bg-secondary text-on-secondary px-1 rounded">韓</span> ${w.association_ko} <span class="opacity-60 italic text-[10px]">${w.association_ko_pron || ''}</span>
                        </span>
                    </div>
                    ` : ''}
                    <div class="mt-4 pt-4 paper-dashed-border"></div>
                </div>
            `).join('');
        };

        renderWords(words);

        // Bind real-time local search filters
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const query = e.target.value.toLowerCase().trim();
                const filtered = words.filter(w => 
                    w.word.toLowerCase().includes(query) || 
                    w.meaning.toLowerCase().includes(query) || 
                    (w.sentence && w.sentence.toLowerCase().includes(query))
                );
                renderWords(filtered);
            });
        }
    },
    
    library: async () => {
        const container = document.getElementById('library-container');
        
        let exams = [];
        try {
            const res = await fetch('/api/library');
            exams = await res.json();
        } catch (err) {
            console.error('Failed to fetch library:', err);
            if (container) container.innerHTML = `<div class="p-8 text-center text-error font-bold">載入題庫失敗！</div>`;
            return;
        }

        if (!container) return;

        container.innerHTML = exams.map(exam => {
            if (exam.status === 'complete') {
                return `
                    <div class="relative group active:scale-[0.98] transition-transform duration-200">
                        <div class="absolute -inset-1 bg-gradient-to-r from-primary-fixed to-transparent opacity-20 blur rounded-xl"></div>
                        <div class="relative bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm stack-card-1 overflow-hidden cursor-pointer hover:shadow-md hover:border-primary/50 transition-all">
                            <!-- Complete Stamp -->
                            <div class="absolute top-4 right-8 z-20">
                                <div class="stamp-effect font-display-lg text-2xl border-4 px-4 py-2">COMPLETE</div>
                            </div>
                            
                            <div class="flex justify-between items-start mb-6">
                                <div>
                                    <span class="text-label-sm font-label-sm text-secondary uppercase tracking-widest">Simulation</span>
                                    <h3 class="text-headline-md font-headline-md text-primary mt-1">${exam.volume_name}</h3>
                                </div>
                                <div class="bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full text-label-sm font-bold shadow-sm">
                                    ${exam.score} / ${exam.total_score}
                                </div>
                            </div>
                            
                            <div class="grid grid-cols-3 gap-4 mb-6 border-y border-dashed border-outline-variant py-4">
                                <div class="text-center">
                                    <p class="text-label-sm font-label-sm text-on-surface-variant">總題數</p>
                                    <p class="font-display-lg text-lg text-primary">${exam.total_questions}</p>
                                </div>
                                <div class="text-center border-x border-dashed border-outline-variant">
                                    <p class="text-label-sm font-label-sm text-on-surface-variant">預估時間</p>
                                    <p class="font-display-lg text-lg text-primary">${exam.time_limit}</p>
                                </div>
                                <div class="text-center">
                                    <p class="text-label-sm font-label-sm text-on-surface-variant">狀態</p>
                                    <span class="material-symbols-outlined text-primary fill mt-1">check_circle</span>
                                </div>
                            </div>
                            
                            <div class="flex justify-end gap-3">
                                <button onclick="window.app.showExplanationModal(${exam.id})" class="px-6 py-2 border border-primary text-primary rounded-lg font-label-sm hover:bg-surface-container-low transition-all">
                                    查看詳解
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            } else if (exam.status === 'incomplete') {
                return `
                    <div class="relative group active:scale-[0.98] transition-transform duration-200">
                        <div class="relative bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm stack-card-2 cursor-pointer hover:shadow-md hover:border-primary/50 transition-all">
                            <div class="flex justify-between items-start mb-6">
                                <div>
                                    <span class="text-label-sm font-label-sm text-secondary uppercase tracking-widest">Simulation</span>
                                    <h3 class="text-headline-md font-headline-md text-primary mt-1">${exam.volume_name}</h3>
                                </div>
                                <div class="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-label-sm font-bold">
                                    未完成
                                </div>
                            </div>
                            
                            <div class="grid grid-cols-3 gap-4 mb-6 border-y border-dashed border-outline-variant py-4">
                                <div class="text-center">
                                    <p class="text-label-sm font-label-sm text-on-surface-variant">總題數</p>
                                    <p class="font-display-lg text-lg text-primary">${exam.total_questions}</p>
                                </div>
                                <div class="text-center border-x border-dashed border-outline-variant">
                                    <p class="text-label-sm font-label-sm text-on-surface-variant">預估時間</p>
                                    <p class="font-display-lg text-lg text-primary">${exam.time_limit}</p>
                                </div>
                                <div class="text-center">
                                    <p class="text-label-sm font-label-sm text-on-surface-variant">最高得分</p>
                                    <p class="font-display-lg text-lg text-on-surface-variant">--</p>
                                </div>
                            </div>
                            
                            <div class="flex justify-end gap-3">
                                <button onclick="window.app.navigate('quiz')" class="px-8 py-2 bg-primary text-on-primary rounded-lg font-label-sm hover:opacity-90 transition-all flex items-center gap-2 shadow-sm">
                                    開始測驗 <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                return `
                    <div class="relative group active:scale-[0.98] transition-transform duration-200">
                        <div class="relative bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm stack-card-3 opacity-90">
                            <div class="flex justify-between items-start mb-6">
                                <div>
                                    <span class="text-label-sm font-label-sm text-secondary uppercase tracking-widest">Simulation</span>
                                    <h3 class="text-headline-md font-headline-md text-primary mt-1">${exam.volume_name}</h3>
                                </div>
                                <div class="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-label-sm font-bold">
                                    鎖定中
                                </div>
                            </div>
                            
                            <div class="flex items-center justify-center py-12 border-y border-dashed border-outline-variant mb-6 bg-surface-container-low rounded-lg opacity-60">
                                <div class="text-center">
                                    <span class="material-symbols-outlined text-4xl text-outline mb-2">lock</span>
                                    <p class="text-label-sm font-label-sm text-on-surface-variant">完成 Vol. 2 以解鎖此卷</p>
                                </div>
                            </div>
                            
                            <div class="flex justify-end gap-3">
                                <button class="px-8 py-2 bg-outline-variant text-on-surface-variant rounded-lg font-label-sm cursor-not-allowed" disabled>
                                    尚未解鎖
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }
        }).join('');
    },
    
    profile: () => {
        const profile = window.appState.profile || {};
        
        // Animate Progress Bars dynamically based on loaded state
        setTimeout(() => {
            const toeicBar = document.getElementById('progress-toeic');
            const jlptBar = document.getElementById('progress-jlpt');
            if (toeicBar) toeicBar.style.width = `${profile.toeic_progress || 0}%`;
            if (jlptBar) jlptBar.style.width = `${profile.jlpt_progress || 0}%`;
            
            // Animate Radar Chart Polygon dynamically
            const radarPolygon = document.getElementById('radar-polygon');
            if (radarPolygon && profile.radar_points) {
                radarPolygon.setAttribute('points', profile.radar_points);
            }
        }, 100);
    }
};

// Router & State Management
class AppRouter {
    constructor() {
        this.appContainer = document.getElementById('app-container');
        this.navItems = document.querySelectorAll('.nav-item');
        this.bottomNav = document.querySelector('nav');
        this.topBarBadge = document.getElementById('top-bar-badge');
        this.currentRoute = 'practice'; // default route
        
        this.init();
    }
    
    async init() {
        // Bind Nav Click handlers
        this.navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const route = e.currentTarget.getAttribute('data-route');
                this.navigate(route);
            });
        });
        
        // Bind AI Tutor Floating Bubble click
        const bubble = document.getElementById('ai-tutor-bubble');
        if (bubble) {
            bubble.addEventListener('click', () => this.toggleAITutor());
        }
        
        // Fetch User Profile from server on startup
        try {
            const res = await fetch('/api/profile');
            window.appState.profile = await res.json();
            window.appState.targetLanguage = window.appState.profile.target_language;
        } catch (err) {
            console.error('Failed to load profile from backend:', err);
            // Secure static fallback properties
            window.appState.profile = {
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
            window.appState.targetLanguage = 'en';
        }
        
        // Handle initial routing rendering
        this.navigate(this.currentRoute);
        
        // Startup check for tutor agent nudge & weakness quizzes
        this.checkAgentStatus(true);
    }
    
    navigate(route) {
        if (!templates[route]) return;
        
        this.currentRoute = route;
        
        // Handle bottom navigation visibility (hide during active testing/quiz)
        if (route === 'quiz') {
            this.bottomNav.style.display = 'none';
        } else {
            this.bottomNav.style.display = 'flex';
        }
        
        // Update Active Nav Tab Highlights
        this.updateNavUI();
        
        // Update top status bar badge dynamically
        if (route === 'sprint') {
            this.topBarBadge.className = 'text-on-error-container bg-error-container rounded-full px-4 py-1 font-label-sm text-label-sm uppercase tracking-wider transition-all duration-300';
            this.topBarBadge.innerText = 'MATCHMAKING';
        } else if (route === 'quiz') {
            this.topBarBadge.className = 'text-on-primary-fixed-variant bg-primary-fixed rounded-full px-4 py-1 font-label-sm text-label-sm uppercase tracking-wider transition-all duration-300';
            this.topBarBadge.innerText = 'TESTING';
        } else {
            this.topBarBadge.className = 'text-on-primary-fixed-variant bg-tertiary-fixed rounded-full px-4 py-1 font-label-sm text-label-sm uppercase tracking-wider transition-all duration-300';
            this.topBarBadge.innerText = window.appState.targetLanguage === 'en' ? 'TOEIC' : window.appState.targetLanguage === 'jp' ? 'JLPT' : 'TOPIK';
        }
        
        // Trigger smooth fade transition
        this.appContainer.classList.remove('fade-enter-active');
        
        setTimeout(() => {
            this.appContainer.innerHTML = templates[route]();
            this.appContainer.classList.add('fade-enter-active');
            
            // Execute active route controllers
            if (controllers[route]) {
                controllers[route]();
            }
            
            window.scrollTo(0, 0);
        }, 50);
    }
    
    updateNavUI() {
        this.navItems.forEach(item => {
            const isRoute = item.getAttribute('data-route') === this.currentRoute;
            const icon = item.querySelector('.icon');
            
            if (isRoute) {
                item.classList.add('text-primary', 'font-bold', 'bg-primary-fixed', 'rounded-xl', 'shadow-sm');
                item.classList.remove('text-on-secondary-container', 'hover:bg-surface-container-low');
                item.style.transform = 'translateY(-4px)';
                icon.classList.add('fill');
            } else {
                item.classList.remove('text-primary', 'font-bold', 'bg-primary-fixed', 'rounded-xl', 'shadow-sm');
                item.classList.add('text-on-secondary-container', 'hover:bg-surface-container-low');
                item.style.transform = 'translateY(0)';
                icon.classList.remove('fill');
            }
        });
    }

    showAddWordModal() {
        const modal = document.getElementById('add-word-modal');
        const content = document.getElementById('add-word-modal-content');
        if (modal) {
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.remove('opacity-0');
                content.classList.remove('scale-95');
                content.classList.add('scale-100');
            }, 10);
        }
    }
    
    closeAddWordModal() {
        const modal = document.getElementById('add-word-modal');
        const content = document.getElementById('add-word-modal-content');
        if (modal) {
            modal.classList.add('opacity-0');
            content.classList.remove('scale-100');
            content.classList.add('scale-95');
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 300);
        }
    }
    
    async saveNewWord() {
        const word = document.getElementById('new-word-input').value;
        const pos = document.getElementById('new-word-pos').value;
        const pron = document.getElementById('new-word-pron').value;
        const meaning = document.getElementById('new-word-meaning').value;
        const sentence = document.getElementById('new-word-sentence').value;
        
        if (!word || !meaning) {
            alert('請輸入單字與中文釋義！');
            return;
        }
        
        try {
            // Post new vocabulary word to database
            const res = await fetch('/api/vocabulary', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ word, pos, pron, meaning, sentence })
            });

            if (res.ok) {
                const savedWord = await res.json();
                
                // Clear input form fields
                document.getElementById('new-word-input').value = '';
                document.getElementById('new-word-pron').value = '';
                document.getElementById('new-word-meaning').value = '';
                document.getElementById('new-word-sentence').value = '';
                
                this.closeAddWordModal();
                
                // Show polaroid association card if available
                if (savedWord.association_ja && savedWord.association_ko) {
                    setTimeout(() => {
                        this.showCrossLingualModal(
                            savedWord.word,
                            `${savedWord.pos} / ${savedWord.meaning}`,
                            savedWord.association_ja,
                            savedWord.association_ja_pron,
                            savedWord.association_ko,
                            savedWord.association_ko_pron
                        );
                    }, 500);
                } else {
                    this.showToast('單字儲存成功！', 'check_circle');
                }
                
                // Refresh vocabulary view list
                controllers.review();
            } else {
                alert('單字儲存出錯！');
            }
        } catch (err) {
            console.error('Failed to post vocabulary:', err);
            alert('儲存單字時發生錯誤，請確認後端連線！');
        }
    }
    
    showSettingsModal() {
        const modal = document.getElementById('settings-modal');
        const content = document.getElementById('settings-modal-content');
        if (modal) {
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.remove('opacity-0');
                content.classList.remove('scale-95');
                content.classList.add('scale-100');
            }, 10);
        }
    }
    
    closeSettingsModal() {
        const modal = document.getElementById('settings-modal');
        const content = document.getElementById('settings-modal-content');
        if (modal) {
            modal.classList.add('opacity-0');
            content.classList.remove('scale-100');
            content.classList.add('scale-95');
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 300);
        }
    }
    
    async saveSettings() {
        const btn = document.querySelector('#settings-modal-content button.bg-primary');
        const select = document.getElementById('target-language-select');
        const dailyReminder = document.getElementById('daily-reminder-checkbox').checked;
        const newContent = document.getElementById('new-content-checkbox').checked;
        
        const originalText = btn.innerText;
        btn.innerText = '儲存中...';
        
        try {
            // Post updated settings options to server
            const res = await fetch('/api/profile/settings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    targetLanguage: select.value,
                    dailyReminder,
                    newContentNotification: newContent
                })
            });
            const result = await res.json();
            
            if (result.success) {
                window.appState.profile = result.profile;
                window.appState.targetLanguage = result.profile.target_language;
                
                btn.innerText = '已儲存！';
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    this.closeSettingsModal();
                    this.navigate(this.currentRoute); // Refresh current active route templates
                }, 600);
            } else {
                btn.innerText = '儲存失敗';
                setTimeout(() => btn.innerText = originalText, 1000);
            }
        } catch (err) {
            console.error('Failed to save settings:', err);
            btn.innerText = '連線出錯';
            setTimeout(() => btn.innerText = originalText, 1000);
        }
    }
    
    async showExplanationModal(id) {
        const listEl = document.getElementById('explanation-modal-list');
        if (listEl) {
            listEl.innerHTML = `<div class="p-8 text-center text-outline italic animate-pulse">詳解資料加載中...</div>`;
        }

        // Show Modal wrapper UI
        const modal = document.getElementById('explanation-modal');
        const content = document.getElementById('explanation-modal-content');
        if (modal) {
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.remove('opacity-0');
                content.classList.remove('scale-95');
                content.classList.add('scale-100');
            }, 10);
        }

        try {
            // Fetch explanations dynamically
            const res = await fetch(`/api/library/${id}/explanations`);
            const explanations = await res.json();
            
            if (!listEl) return;

            if (explanations.length === 0) {
                listEl.innerHTML = `<div class="p-8 text-center text-outline italic">此模擬卷沒有錯誤訂正紀錄。</div>`;
                return;
            }

            listEl.innerHTML = explanations.map(exp => `
                <div class="p-6 bg-surface-container-low rounded-xl border border-outline-variant relative">
                    <div class="absolute -top-3 -left-2 bg-error-container text-on-error-container px-3 py-1 rounded shadow-sm text-sm font-bold rotate-[-2deg]">
                        ${exp.error_type}
                    </div>
                    <h4 class="font-headline-md text-on-surface mt-2 mb-4">${exp.question}</h4>
                    
                    <div class="space-y-3 mb-6">
                        ${exp.options.map((opt, i) => {
                            const optChar = String.fromCharCode(65 + i); // 'A', 'B', 'C', 'D'
                            let borderClass = "border border-outline-variant bg-surface-container-lowest opacity-50";
                            let checkIcon = "";
                            let textClass = "text-on-surface-variant";
                            
                            if (optChar === exp.correct_option) {
                                borderClass = "border-2 border-primary bg-primary-fixed";
                                textClass = "text-on-primary-fixed font-bold";
                            } else if (optChar === exp.user_option) {
                                borderClass = "border-2 border-error bg-error-container";
                                textClass = "text-on-error-container font-bold";
                                checkIcon = `<span class="material-symbols-outlined text-error ml-auto">close</span>`;
                            }
                            
                            return `
                                <div class="flex items-center gap-3 p-3 rounded-lg ${borderClass}">
                                    <span class="font-bold ${optChar === exp.correct_option ? 'text-primary' : optChar === exp.user_option ? 'text-error' : 'text-outline'}">${optChar}</span>
                                    <span class="${textClass}">${opt}</span>
                                    ${checkIcon}
                                </div>
                            `;
                        }).join('')}
                    </div>
                    
                    <div class="paper-dashed-border mb-4"></div>
                    
                    <div class="font-correction-style text-lg text-secondary">
                        <span class="font-bold block mb-1">【批改筆記】</span>
                        ${exp.note}
                    </div>
                </div>
            `).join('');
        } catch (err) {
            console.error('Failed to load explanations:', err);
            if (listEl) listEl.innerHTML = `<div class="p-8 text-center text-error font-bold">加載詳解出錯，請確認後端連線狀態！</div>`;
        }
    }
    
    closeExplanationModal() {
        const modal = document.getElementById('explanation-modal');
        const content = document.getElementById('explanation-modal-content');
        if (modal) {
            modal.classList.add('opacity-0');
            content.classList.remove('scale-100');
            content.classList.add('scale-95');
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 300);
        }
    }
    
    showToast(message, icon = 'info') {
        const toast = document.createElement('div');
        toast.className = 'fixed top-6 left-1/2 -translate-x-1/2 bg-surface-container-lowest text-on-surface px-6 py-4 rounded-full shadow-lg flex items-center gap-3 z-[200] transform -translate-y-20 opacity-0 transition-all duration-500 border border-outline-variant font-body-md custom-shadow';
        toast.innerHTML = `
            <span class="material-symbols-outlined text-primary fill">${icon}</span>
            <span class="font-bold text-sm tracking-wide">${message}</span>
        `;
        document.body.appendChild(toast);
        
        // Animate toast entry
        setTimeout(() => {
            toast.classList.remove('-translate-y-20', 'opacity-0');
            toast.classList.add('translate-y-0', 'opacity-100');
        }, 10);
        
        // Animate toast exit
        setTimeout(() => {
            toast.classList.remove('translate-y-0', 'opacity-100');
            toast.classList.add('-translate-y-20', 'opacity-0');
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }

    // ==========================================
    // AI TUTOR & RAG METHODS
    // ==========================================
    toggleAITutor(show) {
        const panel = document.getElementById('ai-tutor-panel');
        if (!panel) return;
        
        const isClosed = panel.classList.contains('closed');
        const shouldShow = show !== undefined ? show : isClosed;
        
        if (shouldShow) {
            panel.classList.remove('closed');
            panel.classList.add('open');
            this.checkAgentStatus(false);
        } else {
            panel.classList.remove('open');
            panel.classList.add('closed');
        }
    }

    async checkAgentStatus(isStartup = false) {
        try {
            const res = await fetch('/api/agent/status');
            const status = await res.json();
            
            if (status.success) {
                const nudgeBadge = document.getElementById('ai-nudge-badge');
                const nudgeMsg = document.getElementById('ai-nudge-message');
                
                if (status.nudge && status.nudge.shouldNudge) {
                    if (nudgeBadge) nudgeBadge.classList.remove('hidden');
                    if (nudgeMsg) nudgeMsg.innerText = status.nudge.message;
                    
                    if (isStartup) {
                        setTimeout(() => {
                            this.showToast(`💬 導師建議：${status.nudge.message}`, 'face');
                        }, 1200);
                    }
                } else {
                    if (nudgeBadge) nudgeBadge.classList.add('hidden');
                }
                
                if (status.weaknessQuiz && status.weaknessQuiz.trigger) {
                    this.toggleAITutor(false);
                    this.triggerWeaknessQuiz(status.weaknessQuiz.questions);
                }
            }
        } catch (err) {
            console.error('Failed to check agent status:', err);
        }
    }

    triggerWeaknessQuiz(questions) {
        this.weaknessQuestions = questions;
        this.weaknessAnswers = {};
        
        const container = document.getElementById('weakness-questions-container');
        if (!container) return;
        
        container.innerHTML = questions.map((q, qIdx) => `
            <div class="p-5 bg-surface-container-low rounded-xl border border-outline-variant">
                <span class="text-[10px] font-bold text-error bg-error-container px-2 py-0.5 rounded font-label-sm uppercase mb-3 inline-block">問題 ${qIdx + 1}</span>
                <p class="font-bold text-on-surface mb-4 leading-relaxed">${q.question}</p>
                <div class="space-y-2">
                    ${q.options.map((opt, oIdx) => `
                        <button data-qidx="${qIdx}" data-oidx="${oIdx}" class="weakness-option-${qIdx} w-full p-3 text-left border border-outline-variant rounded-lg bg-surface-container-lowest hover:bg-surface-container-low transition-all text-xs font-medium flex items-center justify-between group active:scale-[0.98]">
                            <span>${opt}</span>
                            <span class="material-symbols-outlined text-[16px] text-outline group-hover:text-primary transition-colors weakness-check-${qIdx}">radio_button_unchecked</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `).join('');
        
        // Disable submission button initially
        const submitBtn = document.getElementById('weakness-submit-btn');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.className = 'w-full py-4 bg-surface-container-high text-outline rounded-xl font-bold transition-all duration-200 cursor-not-allowed flex items-center justify-center gap-2';
            submitBtn.innerText = '提交挑戰答案';
            // Reset to default click handler
            submitBtn.onclick = () => this.submitWeaknessQuiz();
        }

        // Show Modal
        const modal = document.getElementById('weakness-quiz-modal');
        const content = document.getElementById('weakness-quiz-content');
        if (modal) {
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.remove('opacity-0');
                content.classList.remove('scale-95');
                content.classList.add('scale-100');
            }, 10);
        }
        
        // Bind option clicks
        questions.forEach((q, qIdx) => {
            const options = document.querySelectorAll(`.weakness-option-${qIdx}`);
            options.forEach(opt => {
                opt.onclick = () => {
                    const oIdx = parseInt(opt.getAttribute('data-oidx'));
                    this.weaknessAnswers[qIdx] = oIdx;
                    
                    options.forEach(o => {
                        o.classList.remove('bg-primary-fixed', 'border-primary', 'shadow-sm');
                        o.classList.add('bg-surface-container-lowest', 'border-outline-variant');
                        const icon = o.querySelector(`.weakness-check-${qIdx}`);
                        icon.innerText = 'radio_button_unchecked';
                        icon.classList.remove('fill', 'text-primary');
                    });
                    
                    opt.classList.add('bg-primary-fixed', 'border-primary', 'shadow-sm');
                    opt.classList.remove('bg-surface-container-lowest');
                    const icon = opt.querySelector(`.weakness-check-${qIdx}`);
                    icon.innerText = 'radio_button_checked';
                    icon.classList.add('fill', 'text-primary');
                    
                    this.checkWeaknessQuizCompletion();
                };
            });
        });
    }

    checkWeaknessQuizCompletion() {
        const submitBtn = document.getElementById('weakness-submit-btn');
        if (!submitBtn) return;
        
        const answeredCount = Object.keys(this.weaknessAnswers).length;
        const totalCount = this.weaknessQuestions.length;
        
        if (answeredCount === totalCount) {
            submitBtn.disabled = false;
            submitBtn.className = 'w-full py-4 bg-error text-on-error shadow-md hover:opacity-90 active:scale-95 cursor-pointer rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2';
        } else {
            submitBtn.disabled = true;
            submitBtn.className = 'w-full py-4 bg-surface-container-high text-outline rounded-xl font-bold transition-all duration-200 cursor-not-allowed flex items-center justify-center gap-2';
        }
    }

    async submitWeaknessQuiz() {
        let score = 0;
        const corrections = [];
        
        this.weaknessQuestions.forEach((q, qIdx) => {
            const userAns = this.weaknessAnswers[qIdx];
            const isCorrect = userAns === q.correct;
            if (isCorrect) score++;
            corrections.push({
                question: q.question,
                userAnswer: q.options[userAns],
                correctAnswer: q.options[q.correct],
                explanation: q.explanation,
                isCorrect
            });
        });

        const container = document.getElementById('weakness-questions-container');
        if (container) {
            container.innerHTML = `
                <div class="p-6 bg-primary-fixed/20 border border-primary/20 rounded-xl mb-4 text-center">
                    <span class="material-symbols-outlined text-4xl text-primary mb-2">emoji_events</span>
                    <h4 class="font-bold text-lg text-primary">挑戰完成！得分: ${score} / ${this.weaknessQuestions.length}</h4>
                    <p class="text-xs text-on-primary-fixed-variant mt-1">AI 導師已為您解鎖正常學習模式。</p>
                </div>
                <div class="space-y-4">
                    ${corrections.map((c, i) => `
                        <div class="p-5 rounded-xl border ${c.isCorrect ? 'border-primary/30 bg-primary-fixed/5' : 'border-error/30 bg-error-container/10'} text-xs animate-[fade-enter_300ms_ease-out]">
                            <span class="font-bold block mb-2 ${c.isCorrect ? 'text-primary' : 'text-error'}">
                                ${i + 1}. ${c.isCorrect ? '答對了！' : '答錯囉！'}
                            </span>
                            <p class="font-bold text-on-surface mb-2">${c.question}</p>
                            <p class="text-secondary mb-1">您的答案: <span class="font-bold">${c.userAnswer}</span></p>
                            <p class="text-primary mb-3">正確答案: <span class="font-bold">${c.correctAnswer}</span></p>
                            <div class="paper-dashed-border mb-2"></div>
                            <p class="font-correction-style text-secondary leading-relaxed"><span class="font-bold">【導師解析】</span>${c.explanation}</p>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        const submitBtn = document.getElementById('weakness-submit-btn');
        if (submitBtn) {
            submitBtn.className = 'w-full py-4 bg-primary text-on-primary shadow-md hover:opacity-90 active:scale-95 cursor-pointer rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2';
            submitBtn.innerText = '我理解了，關閉挑戰';
            submitBtn.onclick = async () => {
                const modal = document.getElementById('weakness-quiz-modal');
                const content = document.getElementById('weakness-quiz-content');
                if (modal) {
                    modal.classList.add('opacity-0');
                    content.classList.remove('scale-100');
                    content.classList.add('scale-95');
                    setTimeout(() => {
                        modal.classList.add('hidden');
                    }, 300);
                }
                try {
                    await fetch('/api/agent/reset-weakness', { method: 'POST' });
                    this.checkAgentStatus(false);
                    this.navigate(this.currentRoute);
                } catch (e) {
                    console.error('Reset weakness failed:', e);
                }
            };
        }
    }

    async simulateWeakness() {
        try {
            const res = await fetch('/api/agent/simulate-weakness', { method: 'POST' });
            const data = await res.json();
            this.showToast(data.message, 'check_circle');
            this.checkAgentStatus(false);
        } catch (e) {
            console.error('Simulation failed:', e);
        }
    }

    async queryRAG(presetQuery) {
        const input = document.getElementById('rag-query-input');
        const queryVal = presetQuery || (input ? input.value : '');
        
        if (!queryVal.trim()) {
            alert('請輸入您想發問的文法問題！');
            return;
        }

        if (input && !presetQuery) {
            input.value = '';
        }

        const container = document.getElementById('rag-result-container');
        const loading = document.getElementById('rag-loading-view');
        const content = document.getElementById('rag-content-view');
        
        if (!container || !loading || !content) return;
        
        container.classList.remove('hidden');
        loading.classList.remove('hidden');
        content.classList.add('hidden');

        try {
            const res = await fetch(`/api/rag/query?q=${encodeURIComponent(queryVal)}`);
            const result = await res.json();
            
            setTimeout(() => {
                loading.classList.add('hidden');
                content.classList.remove('hidden');
                
                if (result.success) {
                    document.getElementById('rag-book-badge').innerText = result.data.book_name;
                    document.getElementById('rag-book-badge').className = 'bg-tertiary-fixed text-on-tertiary-fixed font-bold text-[10px] px-2.5 py-0.5 rounded-full border border-tertiary/10';
                    document.getElementById('rag-page-badge').innerText = `Page ${result.data.page_number}`;
                    document.getElementById('rag-page-badge').classList.remove('hidden');
                    document.getElementById('rag-topic').innerText = result.data.topic;
                    document.getElementById('rag-summary').innerText = result.data.summary;
                    document.getElementById('rag-detailed').innerText = result.data.detailed_content;
                } else {
                    document.getElementById('rag-book-badge').innerText = '無符合書籍';
                    document.getElementById('rag-book-badge').className = 'bg-error-container text-on-error-container font-bold text-[10px] px-2.5 py-0.5 rounded-full border border-error/10';
                    document.getElementById('rag-page-badge').classList.add('hidden');
                    document.getElementById('rag-topic').innerText = '未匹配到權威文法書';
                    document.getElementById('rag-summary').innerText = result.message;
                    document.getElementById('rag-detailed').innerText = result.fallback_response;
                }
            }, 1200);

        } catch (err) {
            console.error('RAG query failed:', err);
            loading.classList.add('hidden');
            alert('RAG 查詢出錯，請檢查後端連線！');
        }
    }

    showCrossLingualModal(word, meaning, ja, ja_pron, ko, ko_pron) {
        document.getElementById('assoc-word-title').innerText = word;
        document.getElementById('assoc-word-meaning').innerText = meaning;
        document.getElementById('assoc-ja-val').innerText = ja || 'ことわる';
        document.getElementById('assoc-ja-pron-val').innerText = ja_pron || 'kotowaru';
        document.getElementById('assoc-ko-val').innerText = ko || '거절하다';
        document.getElementById('assoc-ko-pron-val').innerText = ko_pron || 'geo-jeol-ha-da';

        const modal = document.getElementById('cross-lingual-modal');
        const content = document.getElementById('cross-lingual-content');
        
        if (modal) {
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.remove('opacity-0');
                content.classList.remove('scale-95');
                content.classList.add('scale-100');
            }, 10);
        }
    }

    closeCrossLingualModal() {
        const modal = document.getElementById('cross-lingual-modal');
        const content = document.getElementById('cross-lingual-content');
        if (modal) {
            modal.classList.add('opacity-0');
            content.classList.remove('scale-100');
            content.classList.add('scale-95');
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 300);
        }
    }
}

// Initialize Application once DOM structure is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new AppRouter();
});
