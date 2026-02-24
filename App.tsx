import { useEffect } from "react";

const SUBJECTS_DATABASE: Record<string, {
  id: string;
  name: string;
  icon: string;
  color: string;
  cognitiveWeights: Record<string, number>;
  learningStyle: string;
  topics: { title: string; description: string; difficulty: number }[];
}> = {
  arabic: {
    id: 'arabic', name: 'اللغة العربية', icon: '📖', color: '#4299e1', learningStyle: 'verbal',
    cognitiveWeights: { logic: 0.2, language: 0.7, science: 0.05, creative: 0.05 },
    topics: [
      { title: 'الاستثناء', description: 'إخراج ما بعد إلا أو إحدى أخواتها من حكم ما قبلها. أدواته: إلا، غير، سوى، خلا، عدا، حاشا.', difficulty: 3 },
      { title: 'المقصور والمنقوص والممدود', description: 'المقصور: اسم معرب آخره ألف لازمة. المنقوص: اسم معرب آخره ياء لازمة. الممدود: اسم معرب آخره همزة قبلها ألف زائدة.', difficulty: 2 },
      { title: 'المجاز المرسل', description: 'استعمال اللفظ في غير ما وُضع له لعلاقة غير المشابهة مع قرينة مانعة. علاقاته: السببية، المسببية، الجزئية، الكلية، المحلية، الحالية.', difficulty: 4 },
      { title: 'نهضة الشعر العربي الحديث', description: 'حركة الإحياء والبعث على يد البارودي وأحمد شوقي وحافظ إبراهيم. العودة إلى الأصالة مع التجديد في المضامين.', difficulty: 2 }
    ]
  },
  science: {
    id: 'science', name: 'العلوم المتكاملة', icon: '🔬', color: '#10b981', learningStyle: 'scientific',
    cognitiveWeights: { logic: 0.3, language: 0.1, science: 0.55, creative: 0.05 },
    topics: [
      { title: 'انتقال الطاقة في النظام البيئي', description: 'السلاسل والشبكات الغذائية، مستويات التغذية، الأهرامات البيئية. كفاءة نقل الطاقة بين المستويات الغذائية.', difficulty: 3 },
      { title: 'الأيض (التمثيل الغذائي)', description: 'البناء الضوئي: تحويل الطاقة الضوئية إلى كيميائية. التنفس الخلوي: أكسدة الجلوكوز وإنتاج ATP. التخمر اللبني والكحولي.', difficulty: 4 },
      { title: 'كيمياء الحرارة (الثيرموديناميكا)', description: 'التفاعلات الطاردة والماصة للحرارة، المحتوى الحراري، قانون هس، حرارة التكوين القياسية.', difficulty: 5 },
      { title: 'النقل في النبات', description: 'الخاصية الأسموزية والشعرية، صعود العصارة النيئة، نظرية التماسك والتلاصق، ضغط الجذر.', difficulty: 3 }
    ]
  },
  math: {
    id: 'math', name: 'الرياضيات', icon: '📐', color: '#8b5cf6', learningStyle: 'logical',
    cognitiveWeights: { logic: 0.7, language: 0.05, science: 0.2, creative: 0.05 },
    topics: [
      { title: 'المصفوفات', description: 'تعريف المصفوفة، أنواعها، العمليات على المصفوفات (الجمع، الطرح، الضرب). المصفوفة المحايدة والمنعكسة.', difficulty: 4 },
      { title: 'المحددات', description: 'حساب محددات المصفوفات 2×2 و 3×3، خواص المحددات، استخدام المحددات في حل المعادلات (قاعدة كرامر).', difficulty: 5 },
      { title: 'المتجهات', description: 'تمثيل المتجهات، العمليات على المتجهات، حاصل الضرب القياسي والاتجاهي، تطبيقات هندسية.', difficulty: 4 },
      { title: 'حساب المثلثات والهندسة التحليلية', description: 'الدوال المثلثية، معادلة الخط المستقيم والدائرة، المسافة بين نقطتين، ميل الخط المستقيم.', difficulty: 3 }
    ]
  },
  programming: {
    id: 'programming', name: 'البرمجة والذكاء الاصطناعي', icon: '💻', color: '#06b6d4', learningStyle: 'logical',
    cognitiveWeights: { logic: 0.65, language: 0.1, science: 0.15, creative: 0.1 },
    topics: [
      { title: 'شبكات الكمبيوتر وDNS', description: 'بروتوكولات الشبكة TCP/IP، نظام أسماء النطاقات DNS، عناوين IP، الشبكات المحلية والواسعة.', difficulty: 3 },
      { title: 'قواعد البيانات', description: 'مفهوم قواعد البيانات العلائقية، الجداول والعلاقات، لغة SQL الأساسية، تصميم قواعد البيانات.', difficulty: 4 },
      { title: 'الأمن السيبراني', description: 'التشفير وأنواعه، الهجمات الإلكترونية (Phishing, Malware)، حماية البيانات، كلمات المرور القوية.', difficulty: 3 },
      { title: 'أساسيات التعلم الآلي', description: 'مفهوم الذكاء الاصطناعي، التعلم الموجه وغير الموجه، الشبكات العصبية البسيطة، تطبيقات عملية.', difficulty: 5 }
    ]
  },
  philosophy: {
    id: 'philosophy', name: 'الفلسفة والمنطق', icon: '🤔', color: '#f59e0b', learningStyle: 'verbal',
    cognitiveWeights: { logic: 0.5, language: 0.2, science: 0.1, creative: 0.2 },
    topics: [
      { title: 'التفكير العلمي', description: 'خصائص التفكير العلمي، المنهج التجريبي، الموضوعية والنسبية، الاستقراء والاستنباط.', difficulty: 3 },
      { title: 'التفكير الناقد', description: 'مهارات التفكير الناقد، تحليل الحجج، اكتشاف المغالطات المنطقية، التمييز بين الرأي والحقيقة.', difficulty: 4 },
      { title: 'التفكير الإبداعي', description: 'خصائص التفكير الإبداعي، العصف الذهني، التفكير الجانبي، حل المشكلات بطرق مبتكرة.', difficulty: 2 }
    ]
  },
  history: {
    id: 'history', name: 'التاريخ', icon: '🏛️', color: '#ef4444', learningStyle: 'visual',
    cognitiveWeights: { logic: 0.15, language: 0.35, science: 0.1, creative: 0.4 },
    topics: [
      { title: 'حضارة بلاد العراق وفينيقيا', description: 'السومريون والبابليون والآشوريون، اختراع الكتابة المسمارية، شريعة حمورابي. الفينيقيون واختراع الأبجدية.', difficulty: 2 },
      { title: 'حضارة اليونان والرومان', description: 'الديمقراطية الأثينية، الفلسفة اليونانية، الإمبراطورية الرومانية، النظام الجمهوري والإمبراطوري.', difficulty: 3 },
      { title: 'مصر في العصر البطلمي', description: 'الإسكندر الأكبر وتأسيس الإسكندرية، البطالمة في مصر، مكتبة الإسكندرية، العلاقة مع روما.', difficulty: 3 }
    ]
  },
  english: {
    id: 'english', name: 'اللغة الإنجليزية', icon: '🇬🇧', color: '#3b82f6', learningStyle: 'verbal',
    cognitiveWeights: { logic: 0.15, language: 0.7, science: 0.05, creative: 0.1 },
    topics: [
      { title: 'Health and Safety', description: 'Vocabulary related to health, safety measures, first aid, healthy lifestyle choices, and medical emergencies.', difficulty: 2 },
      { title: 'Robots and AI', description: 'Technology vocabulary, describing machines, future predictions with will/going to, passive voice with technology.', difficulty: 3 },
      { title: 'Adventure', description: 'Narrative tenses, adventure vocabulary, expressing excitement and fear, past continuous vs past simple.', difficulty: 3 },
      { title: 'Treasure Island', description: 'Classic literature, character analysis, plot summary, themes of adventure and morality.', difficulty: 4 }
    ]
  },
  french: {
    id: 'french', name: 'اللغة الفرنسية', icon: '🇫🇷', color: '#ec4899', learningStyle: 'verbal',
    cognitiveWeights: { logic: 0.15, language: 0.7, science: 0.05, creative: 0.1 },
    topics: [
      { title: 'وصف المدرسة', description: "Le vocabulaire de l'école, les salles de classe, les matières scolaires, prépositions de lieu.", difficulty: 2 },
      { title: 'الساعة والجدول الدراسي', description: "Quelle heure est-il? L'emploi du temps, les jours de la semaine, les moments de la journée.", difficulty: 2 },
      { title: 'صفات الملكية', description: 'Les adjectifs possessifs (mon, ma, mes, ton, ta, tes...), accord avec le nom possédé.', difficulty: 3 },
      { title: 'وصف الأشخاص', description: 'La description physique et morale, les adjectifs qualificatifs, le verbe être et avoir.', difficulty: 2 }
    ]
  },
  islamicStudies: {
    id: 'islamicStudies', name: 'التربية الدينية الإسلامية', icon: '🕌', color: '#059669', learningStyle: 'verbal',
    cognitiveWeights: { logic: 0.2, language: 0.3, science: 0.05, creative: 0.45 },
    topics: [
      { title: 'سورة الروم', description: 'تفسير سورة الروم، آيات الكونية، قدرة الله في الخلق، البعث والنشور، علامات قيام الساعة.', difficulty: 3 },
      { title: 'طلب العلم', description: 'فضل طلب العلم في الإسلام، آداب طالب العلم، العلم النافع، دور العلماء في المجتمع.', difficulty: 2 },
      { title: 'الإيمان باليوم الآخر', description: 'علامات الساعة، البعث والحساب، الجنة والنار، أثر الإيمان باليوم الآخر على السلوك.', difficulty: 2 },
      { title: 'فقه الزكاة', description: 'شروط وجوب الزكاة، مصارف الزكاة الثمانية، نصاب الزكاة، زكاة الفطر، الحكمة من الزكاة.', difficulty: 3 }
    ]
  },
  christianStudies: {
    id: 'christianStudies', name: 'التربية الدينية المسيحية', icon: '⛪', color: '#7c3aed', learningStyle: 'verbal',
    cognitiveWeights: { logic: 0.2, language: 0.3, science: 0.05, creative: 0.45 },
    topics: [
      { title: 'الإيمان بالله الواحد', description: 'عقيدة التوحيد، صفات الله، الثالوث الأقدس، الإيمان المسيحي الأساسي.', difficulty: 2 },
      { title: 'الكنيسة والأسرار المقدسة', description: 'الأسرار السبعة، المعمودية، الإفخارستيا، دور الكنيسة في حياة المؤمن.', difficulty: 3 },
      { title: 'القيم الأخلاقية المسيحية', description: 'المحبة والتسامح، الوصايا العشر، تعاليم السيد المسيح، الفضائل المسيحية.', difficulty: 2 }
    ]
  }
};

export function App() {
  useEffect(() => {
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');

    const w = window as unknown as Record<string, unknown>;

    const appState = {
      scores: {} as Record<string, number>,
      analyzed: false,
      currentTheme: 'light',
      fontScale: 1,
      analysisResults: null as unknown
    };

    function saveState() {
      try { localStorage.setItem('eduai_v2_state', JSON.stringify(appState)); } catch (_e) { /* noop */ }
    }

    function calculateCognitiveSkills(scores: Record<string, number>) {
      const skills: Record<string, { total: number; weight: number; name: string; color: string; icon: string }> = {
        logic: { total: 0, weight: 0, name: 'التفكير المنطقي', color: '#1a365d', icon: '🧮' },
        language: { total: 0, weight: 0, name: 'المهارات اللغوية', color: '#00bcd4', icon: '💬' },
        science: { total: 0, weight: 0, name: 'الاستيعاب العلمي', color: '#10b981', icon: '🔬' },
        creative: { total: 0, weight: 0, name: 'التفكير الإبداعي', color: '#f59e0b', icon: '✨' }
      };
      Object.keys(scores).forEach(id => {
        const subject = SUBJECTS_DATABASE[id];
        if (!subject || !scores[id]) return;
        const score = scores[id];
        Object.keys(subject.cognitiveWeights).forEach(k => {
          skills[k].total += score * subject.cognitiveWeights[k];
          skills[k].weight += subject.cognitiveWeights[k];
        });
      });
      const results: Record<string, { value: number; name: string; color: string; icon: string }> = {};
      Object.keys(skills).forEach(k => {
        if (skills[k].weight > 0) {
          results[k] = {
            value: Math.round(skills[k].total / skills[k].weight),
            name: skills[k].name,
            color: skills[k].color,
            icon: skills[k].icon
          };
        }
      });
      return results;
    }

    function detectLearningProfile(scores: Record<string, number>) {
      const subjectScores = Object.keys(scores).map(id => ({ id, score: scores[id], subject: SUBJECTS_DATABASE[id] })).filter(s => s.subject);
      const verbalAvg = subjectScores.filter(s => s.subject.learningStyle === 'verbal').reduce((a, s) => a + s.score, 0) / Math.max(1, subjectScores.filter(s => s.subject.learningStyle === 'verbal').length);
      const logicalAvg = subjectScores.filter(s => s.subject.learningStyle === 'logical').reduce((a, s) => a + s.score, 0) / Math.max(1, subjectScores.filter(s => s.subject.learningStyle === 'logical').length);
      const scientificAvg = subjectScores.filter(s => s.subject.learningStyle === 'scientific').reduce((a, s) => a + s.score, 0) / Math.max(1, subjectScores.filter(s => s.subject.learningStyle === 'scientific').length);
      const visualAvg = subjectScores.filter(s => s.subject.learningStyle === 'visual').reduce((a, s) => a + s.score, 0) / Math.max(1, subjectScores.filter(s => s.subject.learningStyle === 'visual').length);
      const max = Math.max(verbalAvg, logicalAvg, scientificAvg, visualAvg);
      if (max === logicalAvg) return { type: 'المتعلم المنطقي', desc: 'تتميز بالتفكير التحليلي والمنطقي. تعلمك أفضل عبر حل المسائل خطوة بخطوة.', icon: '🧠', color: '#8b5cf6' };
      if (max === verbalAvg) return { type: 'المتعلم اللغوي', desc: 'تتميز بالقدرة اللغوية والتعبير. تعلمك أفضل عبر القراءة والكتابة والنقاش.', icon: '📝', color: '#4299e1' };
      if (max === scientificAvg) return { type: 'المتعلم العلمي', desc: 'تتميز بالاستيعاب العلمي والتجريبي. تعلمك أفضل عبر التجارب والأدلة المنطقية.', icon: '🔭', color: '#10b981' };
      return { type: 'المتعلم البصري', desc: 'تتميز بالتفكير الإبداعي والتصوري. تعلمك أفضل عبر الخرائط الذهنية والرسوم البيانية.', icon: '🎨', color: '#f59e0b' };
    }

    function analyzeSubjectConnections(scores: Record<string, number>) {
      const connections: { title: string; description: string; type: string }[] = [];
      if (scores.philosophy && scores.programming) {
        const p = scores.philosophy, pr = scores.programming;
        if (p < 60 && pr < 60) connections.push({ title: 'ارتباط الفلسفة بالبرمجة', description: `ضعف التفكير المنطقي في الفلسفة (${p}%) يؤثر على مهارات البرمجة (${pr}%). ننصح بتقوية مهارات التفكير الناقد أولاً.`, type: 'warning' });
        else if (p >= 70 && pr >= 70) connections.push({ title: 'تميز في التفكير المنطقي', description: `تفوقك في الفلسفة (${p}%) يدعم أداءك في البرمجة (${pr}%). استمر في تطوير مهارات حل المشكلات.`, type: 'success' });
      }
      if (scores.math && scores.science) {
        const m = scores.math, s = scores.science;
        if (m < 60 && s < 70) connections.push({ title: 'تأثير الرياضيات على العلوم', description: `ضعف الرياضيات (${m}%) يُصعّب الحسابات العلمية في العلوم (${s}%). ركّز على حل المعادلات أولاً.`, type: 'warning' });
        else if (m >= 75) connections.push({ title: 'قوة الأساس الرياضي', description: `تفوقك في الرياضيات (${m}%) يُمكنك من التعامل مع الحسابات العلمية بسهولة.`, type: 'success' });
      }
      if (scores.arabic && scores.arabic < 55) connections.push({ title: 'تأثير اللغة على الفهم العام', description: `ضعف اللغة العربية (${scores.arabic}%) قد يؤثر على فهم نصوص الأسئلة في جميع المواد. اهتم بالقراءة والفهم.`, type: 'danger' });
      if (scores.english && scores.french && Math.abs(scores.english - scores.french) > 25) {
        const stronger = scores.english > scores.french ? 'الإنجليزية' : 'الفرنسية';
        const weaker = scores.english > scores.french ? 'الفرنسية' : 'الإنجليزية';
        connections.push({ title: 'فجوة بين اللغات الأجنبية', description: `تفوقك في ${stronger} لا ينعكس على ${weaker}. طبّق نفس استراتيجيات التعلم في اللغتين.`, type: 'info' });
      }
      if (scores.history && scores.philosophy && scores.history >= 70 && scores.philosophy < 60)
        connections.push({ title: 'فرصة لتحسين الفلسفة', description: `قدرتك على فهم السياقات التاريخية (${scores.history}%) يمكن أن تساعدك في فهم تطور الأفكار الفلسفية.`, type: 'info' });
      if (connections.length === 0) connections.push({ title: 'تحليل عام', description: 'درجاتك متوازنة نسبياً. استمر في المراجعة المنتظمة لجميع المواد.', type: 'info' });
      return connections;
    }

    function generateRescueCapsules(scores: Record<string, number>) {
      return Object.keys(scores)
        .filter(id => scores[id] && scores[id] < 65 && SUBJECTS_DATABASE[id])
        .map(id => {
          const score = scores[id];
          const subject = SUBJECTS_DATABASE[id];
          const urgency = score < 40 ? 'حرج' : score < 50 ? 'ضعيف' : 'مقبول';
          const advice = score < 40 ? 'ابدأ من الصفر. راجع الشرح الأساسي قبل حل التمارين.' : score < 55 ? 'ركّز على فهم المفاهيم الأساسية ثم حل أمثلة بسيطة.' : 'أنت قريب من النجاح. حل تمارين متنوعة لتثبيت المعلومات.';
          return { subject, score, priority: 100 - score, urgency, advice, topics: subject.topics };
        })
        .sort((a, b) => b.priority - a.priority);
    }

    function generateStudySchedule(scores: Record<string, number>) {
      const prioritized = Object.keys(scores)
        .filter(id => scores[id] && SUBJECTS_DATABASE[id])
        .map(id => ({ id, name: SUBJECTS_DATABASE[id].name, icon: SUBJECTS_DATABASE[id].icon, score: scores[id], priority: scores[id] < 50 ? 'high' : scores[id] < 65 ? 'medium' : 'low' }))
        .sort((a, b) => a.score - b.score);
      const days = ['اليوم الأول', 'اليوم الثاني'];
      const periods = ['الفترة الأولى (8-10 ص)', 'الفترة الثانية (10:30-12:30 م)', 'الفترة الثالثة (2-4 م)', 'الفترة الرابعة (4:30-6:30 م)', 'الفترة الخامسة (8-10 م)', 'الفترة السادسة (10:30-12 م)'];
      let subjectIndex = 0;
      return days.map(day => {
        const daySchedule: { day: string; periods: { time: string; name: string; priority: string; score?: number }[] } = { day, periods: [] };
        periods.forEach((period, periodIndex) => {
          if (periodIndex === 2 || periodIndex === 5) {
            daySchedule.periods.push({ time: period, name: periodIndex === 2 ? '🍽️ راحة + غداء' : '📝 مراجعة سريعة', priority: 'break' });
          } else {
            const subject = prioritized[subjectIndex % prioritized.length];
            daySchedule.periods.push({ time: period, name: `${subject.icon} ${subject.name}`, priority: subject.priority, score: subject.score });
            subjectIndex++;
          }
        });
        return daySchedule;
      });
    }

    function buildRadarSVG(skills: Record<string, { value: number; name: string; color: string; icon?: string }>) {
      const keys = Object.keys(skills);
      const n = keys.length;
      const cx = 160, cy = 160, r = 120;
      const angles = keys.map((_, i) => (Math.PI * 2 * i / n) - Math.PI / 2);
      const levels = [0.2, 0.4, 0.6, 0.8, 1.0];
      let svgInner = '';
      levels.forEach(level => {
        const pts = angles.map(a => `${cx + r * level * Math.cos(a)},${cy + r * level * Math.sin(a)}`).join(' ');
        svgInner += `<polygon points="${pts}" fill="none" stroke="#e2e8f0" stroke-width="1"/>`;
      });
      angles.forEach(a => {
        svgInner += `<line x1="${cx}" y1="${cy}" x2="${cx + r * Math.cos(a)}" y2="${cy + r * Math.sin(a)}" stroke="#e2e8f0" stroke-width="1"/>`;
      });
      const dataPts = keys.map((k, i) => `${cx + r * (skills[k].value / 100) * Math.cos(angles[i])},${cy + r * (skills[k].value / 100) * Math.sin(angles[i])}`).join(' ');
      svgInner += `<polygon points="${dataPts}" fill="rgba(26,54,93,0.15)" stroke="#1a365d" stroke-width="2.5" stroke-linejoin="round"/>`;
      keys.forEach((k, i) => {
        const x = cx + r * (skills[k].value / 100) * Math.cos(angles[i]);
        const y = cy + r * (skills[k].value / 100) * Math.sin(angles[i]);
        svgInner += `<circle cx="${x}" cy="${y}" r="5" fill="#1a365d"/>`;
      });
      keys.forEach((k, i) => {
        const lx = cx + (r + 28) * Math.cos(angles[i]);
        const ly = cy + (r + 28) * Math.sin(angles[i]);
        svgInner += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" font-size="11" font-family="Cairo" fill="var(--text-primary)" font-weight="600">${skills[k].icon || ''} ${skills[k].value}%</text>`;
        const nx = cx + (r + 50) * Math.cos(angles[i]);
        const ny = cy + (r + 50) * Math.sin(angles[i]);
        svgInner += `<text x="${nx}" y="${ny}" text-anchor="middle" dominant-baseline="middle" font-size="9.5" font-family="Cairo" fill="var(--text-muted)">${skills[k].name}</text>`;
      });
      return `<svg width="320" height="320" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">${svgInner}</svg>`;
    }

    function buildBarSVG(scores: Record<string, number>) {
      const entries = Object.keys(scores).map(id => ({ id, score: scores[id], subject: SUBJECTS_DATABASE[id] })).filter(e => e.subject);
      const w = 520, h = 220, padL = 20, padB = 50, padT = 10, barW = Math.floor((w - padL - 20) / entries.length) - 4;
      const maxScore = 100;
      let svgInner = '';
      for (let i = 0; i <= 4; i++) {
        const y = padT + ((4 - i) / 4) * (h - padB - padT);
        svgInner += `<line x1="${padL}" y1="${y}" x2="${w - 10}" y2="${y}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4,3"/>`;
        svgInner += `<text x="${padL - 4}" y="${y}" text-anchor="end" dominant-baseline="middle" font-size="9" font-family="Cairo" fill="var(--text-muted)">${i * 25}</text>`;
      }
      entries.forEach((e, i) => {
        const barH = ((e.score / maxScore) * (h - padB - padT));
        const x = padL + i * (barW + 4);
        const y = padT + (h - padB - padT) - barH;
        const color = e.score < 50 ? '#ef4444' : e.score < 65 ? '#f59e0b' : '#10b981';
        svgInner += `<rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="4" fill="${color}" opacity="0.85"/>`;
        svgInner += `<text x="${x + barW / 2}" y="${y - 5}" text-anchor="middle" font-size="9" font-family="Cairo" fill="${color}" font-weight="700">${e.score}</text>`;
        const iconX = x + barW / 2;
        const iconY = h - padB + 10;
        svgInner += `<text x="${iconX}" y="${iconY}" text-anchor="middle" font-size="13">${e.subject.icon}</text>`;
      });
      return `<svg width="100%" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${svgInner}</svg>`;
    }

    function buildProgressRing(value: number, color: string, label: string, size = 90) {
      const r = 36, cx = size / 2, cy = size / 2;
      const circ = 2 * Math.PI * r;
      const dash = (value / 100) * circ;
      return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="7"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"
          stroke-dasharray="${dash} ${circ}" transform="rotate(-90 ${cx} ${cy})"/>
        <text x="${cx}" y="${cy - 5}" text-anchor="middle" dominant-baseline="middle" font-size="13" font-family="Cairo" fill="var(--text-primary)" font-weight="700">${value}%</text>
        <text x="${cx}" y="${cy + 11}" text-anchor="middle" font-size="8" font-family="Cairo" fill="var(--text-muted)">${label}</text>
      </svg>`;
    }

    function buildNeuralSVG() {
      const layers = [[1], [3], [4], [3], [1]];
      const w = 280, h = 160;
      const layerW = w / (layers.length + 1);
      const nodes: { x: number; y: number; layer: number }[] = [];
      layers.forEach((layer, li) => {
        const nodeCount = layer[0];
        layer.forEach((_, ni) => {
          const x = (li + 1) * layerW;
          const y = (h / (nodeCount + 1)) * (ni + 1) + (nodeCount === 1 ? 0 : 0);
          nodes.push({ x, y, layer: li });
        });
      });
      let svgInner = '';
      for (let i = 0; i < nodes.length - 1; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          if (nodes[j].layer === nodes[i].layer + 1) {
            svgInner += `<line x1="${nodes[i].x}" y1="${nodes[i].y}" x2="${nodes[j].x}" y2="${nodes[j].y}" stroke="#4299e1" stroke-width="0.8" opacity="0.3"/>`;
          }
        }
      }
      nodes.forEach((n, idx) => {
        const colors = ['#1a365d', '#2c5282', '#4299e1', '#2c5282', '#1a365d'];
        svgInner += `<circle cx="${n.x}" cy="${n.y}" r="7" fill="${colors[n.layer]}" opacity="0.85"/>`;
        if (idx % 3 === 0) svgInner += `<circle cx="${n.x}" cy="${n.y}" r="11" fill="none" stroke="${colors[n.layer]}" stroke-width="1" opacity="0.3"/>`;
      });
      return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${svgInner}</svg>`;
    }

    function buildAIThinkingTimeline() {
      const steps = [
        { icon: '📥', label: 'جمع البيانات', color: '#4299e1' },
        { icon: '⚙️', label: 'محرك الاستدلال', color: '#8b5cf6' },
        { icon: '🔗', label: 'التحليل الترابطي', color: '#10b981' },
        { icon: '🚨', label: 'نظام الإنقاذ', color: '#ef4444' },
        { icon: '📅', label: 'مخطط الدراسة', color: '#f59e0b' }
      ];
      const w = 520, h = 80;
      const step = w / (steps.length + 1);
      let svgInner = `<line x1="${step}" y1="${h / 2}" x2="${w - step}" y2="${h / 2}" stroke="#e2e8f0" stroke-width="2"/>`;
      steps.forEach((s, i) => {
        const x = (i + 1) * step;
        svgInner += `<circle cx="${x}" cy="${h / 2}" r="18" fill="${s.color}" opacity="0.9"/>`;
        svgInner += `<text x="${x}" y="${h / 2}" text-anchor="middle" dominant-baseline="middle" font-size="14">${s.icon}</text>`;
        svgInner += `<text x="${x}" y="${h / 2 + 28}" text-anchor="middle" font-size="9" font-family="Cairo" fill="var(--text-secondary)">${s.label}</text>`;
      });
      return `<svg width="100%" viewBox="0 0 ${w} ${h + 20}" xmlns="http://www.w3.org/2000/svg">${svgInner}</svg>`;
    }

    function displayStatistics(scores: Record<string, number>) {
      const values = Object.values(scores);
      const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
      const max = Math.max(...values);
      const min = Math.min(...values);
      const belowAvg = values.filter(v => v < 65).length;
      const grid = document.getElementById('statsGrid');
      if (!grid) return;
      grid.innerHTML = `
        <div class="stat-card">${buildProgressRing(avg, '#1a365d', 'المتوسط العام')}<div class="stat-label" style="margin-top:0.5rem">المتوسط العام</div></div>
        <div class="stat-card success">${buildProgressRing(max, '#10b981', 'أعلى درجة')}<div class="stat-label" style="margin-top:0.5rem">أعلى درجة</div></div>
        <div class="stat-card danger">${buildProgressRing(min, '#ef4444', 'أدنى درجة')}<div class="stat-label" style="margin-top:0.5rem">أدنى درجة</div></div>
        <div class="stat-card ${belowAvg > 0 ? 'warning' : 'success'}">
          <div class="stat-value" style="color:${belowAvg > 0 ? '#f59e0b' : '#10b981'}">${belowAvg}</div>
          <div class="stat-label">مواد تحتاج تحسين</div>
        </div>
      `;
    }

    function displayCognitiveSkills(skills: Record<string, { value: number; name: string; color: string; icon: string }>) {
      const container = document.getElementById('skillsContainer');
      if (!container) return;
      const radarHTML = buildRadarSVG(skills);
      let skillsHTML = '<div style="display:flex;flex-direction:column;gap:1rem;margin-top:1rem;">';
      Object.values(skills).forEach(skill => {
        const colorMap: Record<string, string> = { '#1a365d': 'logic', '#00bcd4': 'language', '#10b981': 'science', '#f59e0b': 'creative' };
        const cls = colorMap[skill.color] || 'logic';
        skillsHTML += `
          <div class="skill-item">
            <div class="skill-header">
              <span class="skill-name">${skill.icon} ${skill.name}</span>
              <span class="skill-value">${skill.value}%</span>
            </div>
            <div class="skill-bar">
              <div class="skill-progress ${cls}" style="width:${skill.value}%"></div>
            </div>
          </div>`;
      });
      skillsHTML += '</div>';
      container.innerHTML = `<div style="display:flex;justify-content:center;margin-bottom:1rem;">${radarHTML}</div>${skillsHTML}`;
    }

    function displayConnections(connections: { title: string; description: string; type: string }[]) {
      const container = document.getElementById('connectionsContainer');
      if (!container) return;
      const colorMap: Record<string, string> = { warning: 'var(--warning)', danger: 'var(--danger)', success: 'var(--success)', info: 'var(--info)' };
      container.innerHTML = connections.map(conn => `
        <div class="connection-item" style="border-right-color:${colorMap[conn.type] || 'var(--info)'}">
          <div class="connection-title">${conn.title}</div>
          <div class="connection-desc">${conn.description}</div>
        </div>`).join('');
    }

    function displayLearningProfile(profile: { type: string; desc: string; icon: string; color: string }) {
      const container = document.getElementById('learningProfileContainer');
      if (!container) return;
      container.innerHTML = `
        <div style="display:flex;align-items:center;gap:1rem;padding:1rem;background:${profile.color}15;border-radius:12px;border:2px solid ${profile.color}30;">
          <div style="font-size:2.5rem">${profile.icon}</div>
          <div>
            <div style="font-weight:700;font-size:1.1rem;color:${profile.color}">${profile.type}</div>
            <div style="color:var(--text-secondary);font-size:0.9rem;margin-top:0.25rem">${profile.desc}</div>
          </div>
        </div>`;
    }

    function displayScoresChart(scores: Record<string, number>) {
      const container = document.getElementById('scoresChartContainer');
      if (!container) return;
      container.innerHTML = `<div style="overflow-x:auto">${buildBarSVG(scores)}</div>`;
    }

    function displayRescueCapsules(capsules: ReturnType<typeof generateRescueCapsules>) {
      const container = document.getElementById('rescueContainer');
      const countBadge = document.getElementById('rescueCount');
      if (!container || !countBadge) return;
      countBadge.textContent = `${capsules.length} مواد`;
      if (capsules.length === 0) {
        container.innerHTML = `<div class="alert alert-success"><span>✅</span><div>ممتاز! جميع درجاتك فوق 65. استمر في التفوق!</div></div>`;
        return;
      }
      container.innerHTML = capsules.map(capsule => {
        const urgencyColor = capsule.score < 40 ? '#ef4444' : capsule.score < 50 ? '#ef4444' : '#f59e0b';
        const topicsHTML = capsule.topics.map(topic => {
          const stars = '⭐'.repeat(topic.difficulty || 1);
          return `<li class="capsule-topic">
            <span class="topic-icon">📌</span>
            <div class="topic-content">
              <h4>${topic.title} <span style="font-size:0.75rem;color:var(--text-muted)">${stars}</span></h4>
              <p>${topic.description}</p>
              <small style="color:var(--warning);font-weight:500">💡 ${capsule.advice}</small>
            </div>
          </li>`;
        }).join('');
        return `<div class="capsule-card" style="border-color:${urgencyColor}">
          <div class="capsule-header" style="background:${urgencyColor}10">
            <span class="capsule-subject" style="color:${urgencyColor}">${capsule.subject.icon} ${capsule.subject.name}</span>
            <div style="display:flex;gap:0.5rem;align-items:center">
              <span style="font-size:0.75rem;color:${urgencyColor};font-weight:600">${capsule.urgency}</span>
              <span class="capsule-score" style="background:${urgencyColor}">${capsule.score}%</span>
            </div>
          </div>
          <div class="capsule-body"><ul class="capsule-topics">${topicsHTML}</ul></div>
        </div>`;
      }).join('');
    }

    function displaySchedule(schedule: ReturnType<typeof generateStudySchedule>) {
      const container = document.getElementById('scheduleContainer');
      if (!container) return;
      let tableHTML = `<table class="schedule-table"><thead><tr><th>الفترة</th><th>${schedule[0].day}</th><th>${schedule[1].day}</th></tr></thead><tbody>`;
      for (let i = 0; i < schedule[0].periods.length; i++) {
        const p1 = schedule[0].periods[i], p2 = schedule[1].periods[i];
        tableHTML += `<tr>
          <td><strong>${p1.time}</strong></td>
          <td><div class="schedule-slot priority-${p1.priority}">${p1.name}${p1.score ? `<br><small>(${p1.score}%)</small>` : ''}</div></td>
          <td><div class="schedule-slot priority-${p2.priority}">${p2.name}${p2.score ? `<br><small>(${p2.score}%)</small>` : ''}</div></td>
        </tr>`;
      }
      tableHTML += '</tbody></table>';
      container.innerHTML = tableHTML;
    }

    function initializeScoresGrid() {
      const grid = document.getElementById('scoresGrid');
      if (!grid) return;
      grid.innerHTML = '';
      Object.values(SUBJECTS_DATABASE).forEach(subject => {
        const card = document.createElement('div');
        card.className = 'subject-card';
        card.id = `card-${subject.id}`;
        card.innerHTML = `
          <div class="subject-header">
            <div class="subject-icon" style="background:${subject.color}15;color:${subject.color}">${subject.icon}</div>
            <div>
              <div class="subject-name">${subject.name}</div>
              <div class="subject-topics">${subject.topics.length} موضوعات</div>
            </div>
          </div>
          <div class="score-input-wrapper">
            <input type="number" class="score-input" id="score-${subject.id}" min="0" max="100" placeholder="أدخل الدرجة" oninput="window._eduai.updateScoreVisual('${subject.id}', this.value)">
            <span class="score-label">/ 100</span>
          </div>`;
        grid.appendChild(card);
      });
    }

    function initializeKnowledgeBase() {
      const tabsContainer = document.getElementById('knowledgeTabs');
      const contentContainer = document.getElementById('knowledgeContent');
      if (!tabsContainer || !contentContainer) return;
      let tabsHTML = '', contentHTML = '', isFirst = true;
      Object.values(SUBJECTS_DATABASE).forEach(subject => {
        tabsHTML += `<button class="knowledge-tab ${isFirst ? 'active' : ''}" onclick="window._eduai.showKnowledgeTab('${subject.id}')">${subject.icon} ${subject.name}</button>`;
        const topicsHTML = subject.topics.map(t => {
          const stars = '⭐'.repeat(t.difficulty || 1);
          return `<div class="topic-card"><h4 class="topic-title">${t.title} <span style="font-size:0.8rem;opacity:0.6">${stars}</span></h4><p class="topic-desc">${t.description}</p></div>`;
        }).join('');
        contentHTML += `<div class="knowledge-content ${isFirst ? 'active' : ''}" id="knowledge-${subject.id}">${topicsHTML}</div>`;
        isFirst = false;
      });
      tabsContainer.innerHTML = tabsHTML;
      contentContainer.innerHTML = contentHTML;
    }

    function loadSavedState() {
      try {
        const saved = localStorage.getItem('eduai_v2_state');
        if (saved) {
          const state = JSON.parse(saved);
          if (state.fontScale) { appState.fontScale = state.fontScale; document.documentElement.style.setProperty('--font-scale', String(state.fontScale)); }
          if (state.currentTheme === 'dark') { const ei = w._eduai as { toggleTheme?: () => void }; if (ei?.toggleTheme) ei.toggleTheme(); }
        }
      } catch (_e) { /* noop */ }
    }

    const eduai = {
      updateScoreVisual(subjectId: string, value: string) {
        const card = document.getElementById(`card-${subjectId}`);
        if (!card) return;
        const score = parseInt(value) || 0;
        card.classList.remove('danger', 'warning', 'success');
        if (score > 0) { card.classList.add(score < 50 ? 'danger' : score < 65 ? 'warning' : 'success'); }
        appState.scores[subjectId] = score;
      },
      performAnalysis() {
        const scores: Record<string, number> = {};
        let hasScores = false;
        Object.keys(SUBJECTS_DATABASE).forEach(id => {
          const input = document.getElementById(`score-${id}`) as HTMLInputElement;
          if (!input) return;
          const value = parseInt(input.value);
          if (!isNaN(value) && value >= 0 && value <= 100) { scores[id] = value; hasScores = true; }
        });
        if (!hasScores) { alert('يرجى إدخال درجة واحدة على الأقل للتحليل'); return; }
        appState.scores = scores;
        appState.analyzed = true;

        const btn = document.getElementById('analyzeBtn');
        if (btn) { btn.textContent = '⏳ جارٍ التحليل...'; (btn as HTMLButtonElement).disabled = true; }

        setTimeout(() => {
          const cognitiveSkills = calculateCognitiveSkills(scores);
          const connections = analyzeSubjectConnections(scores);
          const capsules = generateRescueCapsules(scores);
          const schedule = generateStudySchedule(scores);
          const profile = detectLearningProfile(scores);

          appState.analysisResults = { skills: cognitiveSkills, connections, capsules, schedule, profile, timestamp: new Date().toISOString() };

          displayStatistics(scores);
          displayCognitiveSkills(cognitiveSkills);
          displayConnections(connections);
          displayLearningProfile(profile);
          displayScoresChart(scores);
          displayRescueCapsules(capsules);
          displaySchedule(schedule);

          const noAnalysis = document.getElementById('noAnalysis');
          const analysisResults = document.getElementById('analysisResults');
          const noSchedule = document.getElementById('noSchedule');
          const scheduleResults = document.getElementById('scheduleResults');

          if (noAnalysis) noAnalysis.style.display = 'none';
          if (analysisResults) analysisResults.classList.add('active');
          if (noSchedule) noSchedule.style.display = 'none';
          if (scheduleResults) scheduleResults.classList.add('active');

          if (btn) { btn.innerHTML = '<span>✅</span><span>تم التحليل بنجاح!</span>'; (btn as HTMLButtonElement).disabled = false; }

          eduai.showTab('analysis');
          saveState();
        }, 600);
      },
      showTab(tabId: string) {
        document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.nav-tab').forEach(el => el.classList.remove('active'));
        const tab = document.getElementById(`tab-${tabId}`);
        if (tab) tab.classList.add('active');
        const btn = document.querySelector(`.nav-tab[data-tab="${tabId}"]`);
        if (btn) btn.classList.add('active');
      },
      adjustFontSize(delta: number) {
        appState.fontScale = Math.max(0.8, Math.min(1.4, appState.fontScale + delta));
        document.documentElement.style.setProperty('--font-scale', String(appState.fontScale));
        saveState();
      },
      toggleTheme() {
        appState.currentTheme = appState.currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', appState.currentTheme);
        const icon = document.getElementById('themeIcon');
        const text = document.getElementById('themeText');
        if (appState.currentTheme === 'dark') { if (icon) icon.textContent = '☀️'; if (text) text.textContent = 'الوضع الفاتح'; }
        else { if (icon) icon.textContent = '🌙'; if (text) text.textContent = 'الوضع الليلي'; }
        saveState();
      },
      showKnowledgeTab(subjectId: string) {
        document.querySelectorAll('.knowledge-content').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.knowledge-tab').forEach(el => el.classList.remove('active'));
        const content = document.getElementById(`knowledge-${subjectId}`);
        if (content) content.classList.add('active');
        const btn = (event as Event)?.target as HTMLElement;
        if (btn) btn.classList.add('active');
      },
      buildAIThinkingTimeline
    };

    w._eduai = eduai;

    const navTabEls = document.querySelectorAll('.nav-tab');
    navTabEls.forEach(btn => {
      btn.addEventListener('click', function (this: HTMLElement) {
        const tabId = this.dataset.tab;
        if (tabId) eduai.showTab(tabId);
      });
    });

    const aboutTimelineEl = document.getElementById('aboutAITimeline');
    if (aboutTimelineEl) aboutTimelineEl.innerHTML = buildAIThinkingTimeline();
    const aboutNeuralEl = document.getElementById('aboutNeuralNet');
    if (aboutNeuralEl) aboutNeuralEl.innerHTML = buildNeuralSVG();

    initializeScoresGrid();
    initializeKnowledgeBase();
    loadSavedState();

    return () => { /* cleanup */ };
  }, []);

  return (
    <div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&display=swap');
        :root {
          --primary-dark: #1a365d; --primary-medium: #2c5282; --primary-light: #4299e1;
          --accent-cyan: #00bcd4; --accent-cyan-light: #4dd0e1;
          --bg-white: #ffffff; --bg-light: #f8fafc; --bg-gray: #f1f5f9; --bg-dark: #0f172a;
          --text-primary: #1e293b; --text-secondary: #475569; --text-muted: #94a3b8; --text-white: #ffffff;
          --success: #10b981; --warning: #f59e0b; --danger: #ef4444; --info: #3b82f6;
          --font-scale: 1; --border-radius: 14px;
          --shadow-sm: 0 1px 3px rgba(0,0,0,0.08); --shadow-md: 0 4px 12px rgba(0,0,0,0.1); --shadow-lg: 0 8px 24px rgba(0,0,0,0.12);
          --transition: all 0.3s ease;
        }
        [data-theme="dark"] {
          --bg-white: #1e293b; --bg-light: #0f172a; --bg-gray: #334155;
          --text-primary: #f1f5f9; --text-secondary: #cbd5e1; --text-muted: #64748b;
          --shadow-sm: 0 1px 3px rgba(0,0,0,0.3); --shadow-md: 0 4px 12px rgba(0,0,0,0.4); --shadow-lg: 0 8px 24px rgba(0,0,0,0.5);
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Cairo', 'Segoe UI', Tahoma, sans-serif; font-size: calc(16px * var(--font-scale)); line-height: 1.7; background: var(--bg-light); color: var(--text-primary); min-height: 100vh; transition: var(--transition); }
        
        .header { background: var(--bg-white); border-bottom: 2px solid var(--bg-gray); padding: 1rem 2rem; position: sticky; top: 0; z-index: 100; box-shadow: var(--shadow-sm); }
        .header-content { max-width: 1400px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
        .logo { display: flex; align-items: center; gap: 0.75rem; }
        .logo-icon { width: 52px; height: 52px; background: linear-gradient(135deg, #1a365d, #4299e1); border-radius: 14px; display: flex; align-items: center; justify-content: center; color: white; font-size: 1.4rem; font-weight: 800; box-shadow: 0 4px 12px rgba(26,54,93,0.3); position: relative; overflow: hidden; }
        .logo-icon::after { content:''; position:absolute; inset:0; background: linear-gradient(45deg,transparent 40%,rgba(255,255,255,0.15)); }
        .logo-text h1 { font-size: calc(1.2rem * var(--font-scale)); font-weight: 700; color: var(--primary-dark); }
        .logo-text span { font-size: calc(0.72rem * var(--font-scale)); color: var(--text-muted); }
        .header-badge { display:inline-flex; align-items:center; gap:0.3rem; padding:0.2rem 0.6rem; background:linear-gradient(135deg,#1a365d,#4299e1); color:white; border-radius:20px; font-size:0.65rem; font-weight:700; }
        .header-controls { display: flex; align-items: center; gap: 0.75rem; }
        .control-btn { padding: 0.5rem 1rem; border: 2px solid var(--bg-gray); background: var(--bg-white); color: var(--text-secondary); border-radius: 10px; cursor: pointer; font-family: inherit; font-size: calc(0.875rem * var(--font-scale)); font-weight: 500; transition: var(--transition); display: flex; align-items: center; gap: 0.5rem; }
        .control-btn:hover { border-color: var(--primary-light); color: var(--primary-dark); background: rgba(66,153,225,0.05); }
        .font-controls { display: flex; gap: 0.25rem; }
        .font-btn { width: 36px; height: 36px; border: 2px solid var(--bg-gray); background: var(--bg-white); border-radius: 8px; cursor: pointer; font-weight: 700; color: var(--text-secondary); transition: var(--transition); }
        .font-btn:hover { border-color: var(--primary-light); color: var(--primary-dark); }
        
        .nav-tabs { background: var(--bg-white); border-bottom: 2px solid var(--bg-gray); padding: 0 2rem; }
        .nav-tabs-inner { max-width: 1400px; margin: 0 auto; display: flex; gap: 0.25rem; overflow-x: auto; padding: 0.5rem 0; }
        .nav-tab { padding: 0.7rem 1.25rem; background: transparent; border: none; border-radius: 10px 10px 0 0; cursor: pointer; font-family: inherit; font-size: calc(0.875rem * var(--font-scale)); font-weight: 500; color: var(--text-secondary); white-space: nowrap; transition: var(--transition); position: relative; }
        .nav-tab:hover { background: var(--bg-gray); color: var(--text-primary); }
        .nav-tab.active { background: var(--bg-light); color: var(--primary-dark); font-weight: 700; }
        .nav-tab.active::after { content: ''; position: absolute; bottom: -2px; left: 0; right: 0; height: 3px; background: linear-gradient(90deg,#1a365d,#4299e1); border-radius: 3px 3px 0 0; }
        
        .main-content { max-width: 1400px; margin: 0 auto; padding: 2rem; }
        .tab-content { display: none; }
        .tab-content.active { display: block; animation: fadeIn 0.35s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        
        .card { background: var(--bg-white); border-radius: var(--border-radius); box-shadow: var(--shadow-sm); border: 1px solid var(--bg-gray); overflow: hidden; transition: var(--transition); }
        .card:hover { box-shadow: var(--shadow-md); transform: translateY(-1px); }
        .card-header { padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--bg-gray); display: flex; align-items: center; justify-content: space-between; gap: 1rem; background: linear-gradient(to left, var(--bg-white), var(--bg-light)); }
        .card-title { font-size: calc(1.05rem * var(--font-scale)); font-weight: 700; color: var(--text-primary); display: flex; align-items: center; gap: 0.5rem; }
        .card-body { padding: 1.5rem; }
        
        .scores-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 1rem; }
        .subject-card { background: var(--bg-white); border: 2px solid var(--bg-gray); border-radius: var(--border-radius); padding: 1.25rem; transition: var(--transition); position: relative; overflow: hidden; }
        .subject-card::before { content:''; position:absolute; top:0; right:0; width:4px; height:100%; background:var(--bg-gray); transition: var(--transition); }
        .subject-card:hover { border-color: var(--primary-light); box-shadow: var(--shadow-md); transform: translateY(-2px); }
        .subject-card.danger::before { background: var(--danger); }
        .subject-card.warning::before { background: var(--warning); }
        .subject-card.success::before { background: var(--success); }
        .subject-card.danger { border-color: var(--danger); background: rgba(239,68,68,0.03); }
        .subject-card.warning { border-color: var(--warning); background: rgba(245,158,11,0.03); }
        .subject-card.success { border-color: var(--success); background: rgba(16,185,129,0.03); }
        .subject-header { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem; }
        .subject-icon { width: 46px; height: 46px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.3rem; flex-shrink: 0; }
        .subject-name { font-weight: 700; color: var(--text-primary); font-size: calc(0.9rem * var(--font-scale)); }
        .subject-topics { font-size: calc(0.72rem * var(--font-scale)); color: var(--text-muted); margin-top: 0.2rem; }
        .score-input-wrapper { position: relative; }
        .score-input { width: 100%; padding: 0.75rem 1rem; border: 2px solid var(--bg-gray); border-radius: 10px; font-family: inherit; font-size: calc(1.1rem * var(--font-scale)); font-weight: 700; text-align: center; transition: var(--transition); background: var(--bg-white); color: var(--text-primary); }
        .score-input:focus { outline: none; border-color: var(--primary-light); box-shadow: 0 0 0 3px rgba(66,153,225,0.15); }
        .score-label { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); font-size: calc(0.72rem * var(--font-scale)); color: var(--text-muted); font-weight: 600; }
        
        .analyze-section { text-align: center; margin: 2rem 0; }
        .analyze-btn { padding: 1rem 3.5rem; background: linear-gradient(135deg, #1a365d, #2c5282); color: white; border: none; border-radius: 14px; font-family: inherit; font-size: calc(1.1rem * var(--font-scale)); font-weight: 700; cursor: pointer; transition: var(--transition); display: inline-flex; align-items: center; gap: 0.75rem; box-shadow: 0 4px 15px rgba(26,54,93,0.35); letter-spacing: 0.03em; }
        .analyze-btn:hover { background: linear-gradient(135deg,#2c5282,#4299e1); transform: translateY(-3px); box-shadow: 0 8px 25px rgba(26,54,93,0.4); }
        .analyze-btn:active { transform: translateY(0); }
        .analyze-btn:disabled { opacity: 0.7; cursor: not-allowed; transform: none; }
        
        .results-section { display: none; }
        .results-section.active { display: block; animation: fadeIn 0.5s ease; }
        .results-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
        
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
        .stat-card { background: var(--bg-white); border: 1px solid var(--bg-gray); border-radius: var(--border-radius); padding: 1.25rem; text-align: center; transition: var(--transition); }
        .stat-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
        .stat-value { font-size: calc(2.2rem * var(--font-scale)); font-weight: 800; color: var(--primary-dark); line-height: 1; }
        .stat-label { font-size: calc(0.8rem * var(--font-scale)); color: var(--text-secondary); margin-top: 0.5rem; font-weight: 500; }
        .stat-card.danger .stat-value { color: var(--danger); }
        .stat-card.warning .stat-value { color: var(--warning); }
        .stat-card.success .stat-value { color: var(--success); }
        
        .skill-item { margin-bottom: 1.1rem; }
        .skill-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem; }
        .skill-name { font-weight: 600; color: var(--text-primary); font-size: calc(0.88rem * var(--font-scale)); }
        .skill-value { font-weight: 800; color: var(--primary-dark); font-size: calc(0.88rem * var(--font-scale)); }
        .skill-bar { height: 10px; background: var(--bg-gray); border-radius: 6px; overflow: hidden; }
        .skill-progress { height: 100%; border-radius: 6px; transition: width 1s cubic-bezier(0.4,0,0.2,1); }
        .skill-progress.logic { background: linear-gradient(90deg, #1a365d, #2c5282); }
        .skill-progress.language { background: linear-gradient(90deg, #00bcd4, #4dd0e1); }
        .skill-progress.science { background: linear-gradient(90deg, #10b981, #34d399); }
        .skill-progress.creative { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
        
        .connection-item { padding: 1rem; background: var(--bg-light); border-radius: 10px; margin-bottom: 0.75rem; border-right: 4px solid var(--primary-dark); }
        .connection-title { font-weight: 700; color: var(--text-primary); margin-bottom: 0.4rem; font-size: calc(0.88rem * var(--font-scale)); }
        .connection-desc { font-size: calc(0.83rem * var(--font-scale)); color: var(--text-secondary); line-height: 1.65; }
        
        .capsule-card { background: var(--bg-white); border: 2px solid var(--danger); border-radius: var(--border-radius); overflow: hidden; margin-bottom: 1.1rem; transition: var(--transition); }
        .capsule-card:hover { transform: translateY(-1px); box-shadow: var(--shadow-md); }
        .capsule-header { padding: 1rem 1.25rem; display: flex; align-items: center; justify-content: space-between; }
        .capsule-subject { font-weight: 700; display: flex; align-items: center; gap: 0.5rem; }
        .capsule-score { color: white; padding: 0.2rem 0.7rem; border-radius: 20px; font-size: calc(0.8rem * var(--font-scale)); font-weight: 700; }
        .capsule-body { padding: 1.25rem; }
        .capsule-topics { list-style: none; }
        .capsule-topic { padding: 0.75rem; background: var(--bg-light); border-radius: 10px; margin-bottom: 0.5rem; display: flex; align-items: flex-start; gap: 0.75rem; }
        .topic-icon { color: var(--primary-dark); font-size: 1.1rem; flex-shrink: 0; margin-top: 0.15rem; }
        .topic-content h4 { font-weight: 700; color: var(--text-primary); margin-bottom: 0.25rem; font-size: calc(0.88rem * var(--font-scale)); }
        .topic-content p { font-size: calc(0.8rem * var(--font-scale)); color: var(--text-secondary); line-height: 1.6; }
        
        .schedule-container { overflow-x: auto; border-radius: 10px; }
        .schedule-table { width: 100%; border-collapse: collapse; min-width: 580px; }
        .schedule-table th, .schedule-table td { padding: 0.9rem 1rem; text-align: center; border: 1px solid var(--bg-gray); font-size: calc(0.83rem * var(--font-scale)); }
        .schedule-table th { background: linear-gradient(135deg,#1a365d,#2c5282); color: white; font-weight: 700; }
        .schedule-table td { background: var(--bg-white); }
        .schedule-table tr:hover td { background: var(--bg-light); }
        .schedule-slot { padding: 0.5rem; border-radius: 8px; font-weight: 600; transition: var(--transition); }
        .schedule-slot.priority-high { background: rgba(239,68,68,0.08); color: var(--danger); border: 1px solid rgba(239,68,68,0.3); }
        .schedule-slot.priority-medium { background: rgba(245,158,11,0.08); color: var(--warning); border: 1px solid rgba(245,158,11,0.3); }
        .schedule-slot.priority-low { background: rgba(16,185,129,0.08); color: var(--success); border: 1px solid rgba(16,185,129,0.3); }
        .schedule-slot.priority-break { background: var(--bg-gray); color: var(--text-muted); border: 1px solid transparent; }
        
        .knowledge-tabs { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem; }
        .knowledge-tab { padding: 0.45rem 0.9rem; background: var(--bg-gray); border: none; border-radius: 20px; cursor: pointer; font-family: inherit; font-size: calc(0.82rem * var(--font-scale)); font-weight: 600; color: var(--text-secondary); transition: var(--transition); }
        .knowledge-tab:hover { background: var(--primary-light); color: white; }
        .knowledge-tab.active { background: linear-gradient(135deg,#1a365d,#2c5282); color: white; box-shadow: 0 2px 8px rgba(26,54,93,0.3); }
        .knowledge-content { display: none; }
        .knowledge-content.active { display: block; animation: fadeIn 0.3s ease; }
        .topic-card { background: var(--bg-light); border-radius: 10px; padding: 1.25rem; margin-bottom: 0.9rem; border-right: 3px solid transparent; transition: var(--transition); }
        .topic-card:hover { border-right-color: var(--primary-light); background: rgba(66,153,225,0.04); }
        .topic-title { font-weight: 700; color: var(--primary-dark); margin-bottom: 0.6rem; font-size: calc(0.95rem * var(--font-scale)); }
        .topic-desc { color: var(--text-secondary); font-size: calc(0.88rem * var(--font-scale)); line-height: 1.8; }
        
        .footer { background: var(--bg-white); border-top: 2px solid var(--bg-gray); padding: 1.75rem 2rem; text-align: center; margin-top: 2rem; }
        .footer-text { color: var(--text-muted); font-size: calc(0.83rem * var(--font-scale)); line-height: 1.8; }
        .footer-brand { font-weight: 800; color: var(--primary-dark); }
        .footer-dots { display:flex; justify-content:center; gap:0.4rem; margin-top:0.75rem; }
        .footer-dot { width:6px; height:6px; border-radius:50%; background:var(--primary-light); opacity:0.4; }
        .footer-dot:nth-child(2) { background:var(--accent-cyan); opacity:0.6; }
        .footer-dot:nth-child(3) { background:var(--primary-dark); opacity:0.8; }
        
        .alert { padding: 1rem 1.25rem; border-radius: 10px; margin-bottom: 1rem; display: flex; align-items: flex-start; gap: 0.75rem; }
        .alert-info { background: rgba(59,130,246,0.08); border: 1px solid rgba(59,130,246,0.25); color: var(--info); }
        .alert-success { background: rgba(16,185,129,0.08); border: 1px solid rgba(16,185,129,0.25); color: var(--success); }
        .alert-warning { background: rgba(245,158,11,0.08); border: 1px solid rgba(245,158,11,0.25); color: var(--warning); }
        .alert-danger { background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.25); color: var(--danger); }
        .badge { display: inline-block; padding: 0.2rem 0.7rem; border-radius: 20px; font-size: calc(0.72rem * var(--font-scale)); font-weight: 700; }
        .badge-success { background: var(--success); color: white; }
        .badge-warning { background: var(--warning); color: white; }
        .badge-danger { background: var(--danger); color: white; }
        .badge-info { background: var(--info); color: white; }
        
        .hero-banner { background: linear-gradient(135deg,#0f172a 0%,#1a365d 50%,#2c5282 100%); border-radius: var(--border-radius); padding: 2rem; margin-bottom: 1.5rem; color: white; position: relative; overflow: hidden; }
        .hero-banner::before { content:''; position:absolute; top:-50%; right:-10%; width:300px; height:300px; background: radial-gradient(circle, rgba(66,153,225,0.2) 0%, transparent 70%); border-radius:50%; }
        .hero-banner::after { content:''; position:absolute; bottom:-30%; left:5%; width:200px; height:200px; background: radial-gradient(circle, rgba(0,188,212,0.15) 0%, transparent 70%); border-radius:50%; }
        .hero-title { font-size: calc(1.4rem * var(--font-scale)); font-weight: 800; margin-bottom: 0.5rem; position:relative; z-index:1; }
        .hero-sub { font-size: calc(0.88rem * var(--font-scale)); opacity: 0.8; position:relative; z-index:1; }
        .hero-badges { display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:1rem; position:relative; z-index:1; }
        .hero-badge { padding:0.3rem 0.8rem; background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); border-radius:20px; font-size:0.75rem; font-weight:600; backdrop-filter:blur(4px); }
        
        .ai-chip { display:inline-flex; align-items:center; gap:0.4rem; padding:0.3rem 0.8rem; background:linear-gradient(135deg,rgba(26,54,93,0.1),rgba(66,153,225,0.1)); border:1px solid rgba(66,153,225,0.3); border-radius:20px; font-size:0.75rem; font-weight:600; color:var(--primary-dark); }
        
        .about-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:1rem; }
        .about-card { background:var(--bg-light); border-radius:12px; padding:1.25rem; border:1px solid var(--bg-gray); transition: var(--transition); }
        .about-card:hover { transform:translateY(-2px); box-shadow:var(--shadow-md); border-color:rgba(66,153,225,0.3); }
        .about-card-icon { font-size:2rem; margin-bottom:0.75rem; }
        .about-card-title { font-weight:700; color:var(--primary-dark); margin-bottom:0.5rem; font-size:calc(1rem * var(--font-scale)); }
        .about-card-desc { color:var(--text-secondary); font-size:calc(0.87rem * var(--font-scale)); line-height:1.75; }
        
        @media (max-width: 768px) {
          .header { padding: 0.75rem 1rem; }
          .header-content { flex-direction: column; text-align: center; }
          .nav-tabs { padding: 0 0.75rem; }
          .main-content { padding: 1rem; }
          .results-grid { grid-template-columns: 1fr; }
          .scores-grid { grid-template-columns: 1fr; }
          .about-grid { grid-template-columns: 1fr; }
          .hero-title { font-size: calc(1.1rem * var(--font-scale)); }
        }
        .nav-tabs-inner::-webkit-scrollbar { height: 3px; }
        .nav-tabs-inner::-webkit-scrollbar-track { background: var(--bg-gray); }
        .nav-tabs-inner::-webkit-scrollbar-thumb { background: var(--primary-light); border-radius: 4px; }
        
        .pulse-ring { animation: pulseRing 2s ease-in-out infinite; }
        @keyframes pulseRing { 0%,100%{opacity:0.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.05)} }
        
        .svg-chart-container { background:var(--bg-light); border-radius:12px; padding:1rem; margin-top:1rem; overflow:hidden; }
        .section-divider { display:flex; align-items:center; gap:1rem; margin:1.5rem 0; }
        .section-divider::before,.section-divider::after { content:''; flex:1; height:1px; background:var(--bg-gray); }
        .section-divider span { color:var(--text-muted); font-size:0.8rem; font-weight:600; white-space:nowrap; }
      `}</style>

      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <circle cx="14" cy="14" r="10" stroke="white" strokeWidth="1.5" opacity="0.4"/>
                <circle cx="14" cy="8" r="2.5" fill="white"/>
                <circle cx="20" cy="17" r="2.5" fill="white"/>
                <circle cx="8" cy="17" r="2.5" fill="white"/>
                <line x1="14" y1="10" x2="19" y2="15.5" stroke="white" strokeWidth="1.2" opacity="0.7"/>
                <line x1="14" y1="10" x2="9" y2="15.5" stroke="white" strokeWidth="1.2" opacity="0.7"/>
                <line x1="10" y1="17" x2="18" y2="17" stroke="white" strokeWidth="1.2" opacity="0.7"/>
              </svg>
            </div>
            <div className="logo-text">
              <h1>المساعد التحليلي للدراسة</h1>
              <span>EDU-AI PRO &nbsp;|&nbsp; الصف الأول الثانوي - الترم الثاني 2026</span>
            </div>
            <span className="header-badge">🤖 AI v2.0</span>
          </div>
          <div className="header-controls">
            <div className="font-controls">
              <button className="font-btn" onClick={() => (window as unknown as Record<string,{adjustFontSize:(d:number)=>void}>)._eduai?.adjustFontSize(-0.1)} title="تصغير الخط">أ-</button>
              <button className="font-btn" onClick={() => (window as unknown as Record<string,{adjustFontSize:(d:number)=>void}>)._eduai?.adjustFontSize(0.1)} title="تكبير الخط">أ+</button>
            </div>
            <button className="control-btn" onClick={() => (window as unknown as Record<string,{toggleTheme:()=>void}>)._eduai?.toggleTheme()}>
              <span id="themeIcon">🌙</span>
              <span id="themeText">الوضع الليلي</span>
            </button>
          </div>
        </div>
      </header>

      <nav className="nav-tabs">
        <div className="nav-tabs-inner">
          <button className="nav-tab active" data-tab="input">📊 إدخال الدرجات</button>
          <button className="nav-tab" data-tab="analysis">🧠 التحليل الذكي</button>
          <button className="nav-tab" data-tab="schedule">📅 الجدول الدراسي</button>
          <button className="nav-tab" data-tab="knowledge">📚 قاعدة المعرفة</button>
          <button className="nav-tab" data-tab="about">ℹ️ حول النظام</button>
        </div>
      </nav>

      <main className="main-content">

        {/* تبويب إدخال الدرجات */}
        <section id="tab-input" className="tab-content active">
          <div className="hero-banner">
            <div className="hero-title">🎓 أدخل درجاتك لتبدأ رحلة التحليل الذكي</div>
            <div className="hero-sub">يستخدم النظام خوارزميات متقدمة لتحليل أدائك وبناء خطة دراسية مخصصة بالكامل لك</div>
            <div className="hero-badges">
              <span className="hero-badge">🔍 10 مواد دراسية</span>
              <span className="hero-badge">🧠 4 مهارات معرفية</span>
              <span className="hero-badge">⚡ خطة 48 ساعة</span>
              <span className="hero-badge">🎯 كبسولات إنقاذ</span>
            </div>
          </div>

          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="card-header">
              <h2 className="card-title">📝 أدخل درجاتك في المواد العشرة</h2>
              <span className="badge badge-info">10 مواد</span>
            </div>
            <div className="card-body">
              <div className="alert alert-info">
                <span>💡</span>
                <div>أدخل درجاتك من 0 إلى 100. ستتلوّن البطاقات تلقائياً حسب مستواك: <strong style={{color:'#ef4444'}}>أحمر</strong> (أقل من 50) • <strong style={{color:'#f59e0b'}}>برتقالي</strong> (50–64) • <strong style={{color:'#10b981'}}>أخضر</strong> (65+)</div>
              </div>
              <div className="scores-grid" id="scoresGrid"></div>
            </div>
          </div>

          <div className="analyze-section">
            <button className="analyze-btn" id="analyzeBtn" onClick={() => (window as unknown as Record<string,{performAnalysis:()=>void}>)._eduai?.performAnalysis()}>
              <span>🔍</span>
              <span>تحليل الدرجات وإنشاء الخطة</span>
            </button>
          </div>
        </section>

        {/* تبويب التحليل الذكي */}
        <section id="tab-analysis" className="tab-content">
          <div id="noAnalysis" className="card">
            <div className="card-body" style={{ textAlign: 'center', padding: '3.5rem' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ margin: '0 auto', display: 'block' }}>
                  <circle cx="40" cy="40" r="36" fill="rgba(66,153,225,0.1)" stroke="#4299e1" strokeWidth="2"/>
                  <circle cx="40" cy="40" r="24" fill="rgba(26,54,93,0.08)"/>
                  <circle cx="40" cy="28" r="4" fill="#1a365d" opacity="0.5"/>
                  <circle cx="52" cy="46" r="4" fill="#4299e1" opacity="0.5"/>
                  <circle cx="28" cy="46" r="4" fill="#00bcd4" opacity="0.5"/>
                  <line x1="40" y1="32" x2="51" y2="43" stroke="#4299e1" strokeWidth="1.5" opacity="0.4"/>
                  <line x1="40" y1="32" x2="29" y2="43" stroke="#00bcd4" strokeWidth="1.5" opacity="0.4"/>
                  <line x1="30" y1="46" x2="50" y2="46" stroke="#1a365d" strokeWidth="1.5" opacity="0.4"/>
                </svg>
              </div>
              <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem', fontWeight: 700 }}>لم يتم التحليل بعد</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>يرجى إدخال درجاتك أولاً ثم الضغط على زر التحليل</p>
              <button className="analyze-btn" style={{ padding: '0.75rem 2rem', fontSize: '0.9rem' }} onClick={() => (window as unknown as Record<string,{showTab:(t:string)=>void}>)._eduai?.showTab('input')}>
                <span>📊</span><span>الذهاب لإدخال الدرجات</span>
              </button>
            </div>
          </div>

          <div id="analysisResults" className="results-section">
            <div className="stats-grid" id="statsGrid"></div>

            <div className="section-divider"><span>🧩 ملف التعلم الشخصي</span></div>
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <div className="card-header">
                <h3 className="card-title">🎭 نمط التعلم الذكي</h3>
                <span className="ai-chip">🤖 AI Profile</span>
              </div>
              <div className="card-body" id="learningProfileContainer"></div>
            </div>

            <div className="section-divider"><span>📊 التحليل البياني</span></div>
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <div className="card-header">
                <h3 className="card-title">📈 مخطط الأداء العام</h3>
                <span className="badge badge-info">مقارنة مرئية</span>
              </div>
              <div className="card-body">
                <div className="svg-chart-container" id="scoresChartContainer"></div>
                <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginTop: '0.75rem', flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}><span style={{ width: 12, height: 12, borderRadius: 3, background: '#ef4444', display: 'inline-block' }}></span>أقل من 50</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}><span style={{ width: 12, height: 12, borderRadius: 3, background: '#f59e0b', display: 'inline-block' }}></span>50 – 64</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}><span style={{ width: 12, height: 12, borderRadius: 3, background: '#10b981', display: 'inline-block' }}></span>65 فأكثر</span>
                </div>
              </div>
            </div>

            <div className="section-divider"><span>🧠 التحليل المعرفي</span></div>
            <div className="results-grid">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">🧠 المهارات المعرفية</h3>
                  <span className="ai-chip">🕸️ Radar</span>
                </div>
                <div className="card-body" id="skillsContainer"></div>
              </div>
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">🔗 التحليل الترابطي</h3>
                  <span className="ai-chip">🔮 Pattern</span>
                </div>
                <div className="card-body" id="connectionsContainer"></div>
              </div>
            </div>

            <div className="section-divider"><span>🚨 خطة الإنقاذ</span></div>
            <div className="card" style={{ marginTop: '0.5rem' }}>
              <div className="card-header">
                <h3 className="card-title">🚨 كبسولات الإنقاذ الدراسية</h3>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span className="badge badge-danger" id="rescueCount">0 مواد</span>
                  <span className="ai-chip">⭐ Priority</span>
                </div>
              </div>
              <div className="card-body" id="rescueContainer">
                <div className="alert alert-success"><span>✅</span><div>ممتاز! جميع درجاتك فوق 65. استمر في التفوق!</div></div>
              </div>
            </div>
          </div>
        </section>

        {/* تبويب الجدول الدراسي */}
        <section id="tab-schedule" className="tab-content">
          <div id="noSchedule" className="card">
            <div className="card-body" style={{ textAlign: 'center', padding: '3.5rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📅</div>
              <h3 style={{ marginBottom: '0.5rem', fontWeight: 700 }}>لم يتم إنشاء الجدول بعد</h3>
              <p style={{ color: 'var(--text-muted)' }}>يرجى تحليل درجاتك أولاً لإنشاء جدول دراسي مخصص</p>
            </div>
          </div>
          <div id="scheduleResults" className="results-section">
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">📅 خطة الـ 48 ساعة المكثفة</h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <span className="badge badge-info">مخصصة حسب نقاط ضعفك</span>
                  <span className="ai-chip">⚡ Smart Plan</span>
                </div>
              </div>
              <div className="card-body">
                <div className="alert alert-warning">
                  <span>⚡</span>
                  <div>هذا الجدول مُصمم خصيصاً بناءً على تحليل درجاتك. <strong style={{ color: 'var(--danger)' }}>أحمر</strong> = أولوية عالية • <strong style={{ color: 'var(--warning)' }}>برتقالي</strong> = متوسط • <strong style={{ color: 'var(--success)' }}>أخضر</strong> = جيد</div>
                </div>
                <div className="schedule-container" id="scheduleContainer"></div>
              </div>
            </div>
          </div>
        </section>

        {/* تبويب قاعدة المعرفة */}
        <section id="tab-knowledge" className="tab-content">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">📚 قاعدة المعرفة التفاعلية</h3>
              <span className="badge badge-info">10 مواد • مواضيع مفصّلة</span>
            </div>
            <div className="card-body">
              <div className="alert alert-info" style={{ marginBottom: '1.25rem' }}>
                <span>📌</span>
                <div>تصفّح موضوعات كل مادة بالتفصيل. نجوم الصعوبة ⭐ تساعدك على تحديد المواضيع الأهم للمراجعة.</div>
              </div>
              <div className="knowledge-tabs" id="knowledgeTabs"></div>
              <div id="knowledgeContent"></div>
            </div>
          </div>
        </section>

        {/* تبويب حول النظام */}
        <section id="tab-about" className="tab-content">
          <div className="hero-banner" style={{ marginBottom: '1.5rem' }}>
            <div className="hero-title">🤖 نظام EDU-AI PRO v2.0</div>
            <div className="hero-sub">مساعد تعليمي ذكي يستخدم خوارزميات استدلالية متقدمة لتحليل الأداء وتخصيص خطة الدراسة</div>
            <div style={{ marginTop: '1.5rem', opacity: 0.9, filter: 'invert(1) brightness(2)' }} id="aboutAITimeline"></div>
          </div>

          <div className="about-grid" style={{ marginBottom: '1.5rem' }}>
            <div className="about-card">
              <div className="about-card-icon">🎯</div>
              <div className="about-card-title">الهدف من النظام</div>
              <div className="about-card-desc">
                نظام المساعد التحليلي للدراسة هو أداة تعليمية ذكية مصممة خصيصاً لطلاب الصف الأول الثانوي في مصر. يستخدم النظام خوارزميات استدلالية <em>(Heuristic Algorithms)</em> لتحليل أداء الطالب وتقديم توصيات مخصصة بدقة عالية.
              </div>
            </div>
            <div className="about-card">
              <div className="about-card-icon">🧠</div>
              <div className="about-card-title">آلية عمل الذكاء الاصطناعي</div>
              <div className="about-card-desc">
                <strong>1. محرك الاستدلال:</strong> يربط الدرجات بالمهارات المعرفية (المنطق، اللغة، العلوم) باستخدام أوزان مرجحة.<br/>
                <strong>2. التحليل الترابطي:</strong> يكتشف العلاقات بين المواد المختلفة بقواعد Pattern Recognition.<br/>
                <strong>3. نمط التعلم:</strong> يصنّف الطالب إلى أحد أنماط التعلم الأربعة تلقائياً.<br/>
                <strong>4. نظام الإنقاذ:</strong> يُولّد كبسولات دراسية مرتّبة حسب الأولوية.<br/>
                <strong>5. مخطط الدراسة:</strong> ينشئ جدول 48 ساعة محسّن بناءً على الأولويات.
              </div>
            </div>
            <div className="about-card">
              <div className="about-card-icon">🏆</div>
              <div className="about-card-title">المسابقة الوطنية للبرمجة والذكاء الاصطناعي</div>
              <div className="about-card-desc">
                هذا المشروع مُقدّم ضمن المسابقة الوطنية للبرمجة والذكاء الاصطناعي 2026. يهدف إلى تقديم حل عملي لمشكلة التعليم الشخصي باستخدام التقنيات الحديثة وجعل التعليم أكثر ذكاءً وتخصيصاً.
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3 className="card-title">🕸️ الشبكة العصبية الاصطناعية للنظام</h3>
              <span className="ai-chip">Neural Network</span>
            </div>
            <div className="card-body" style={{ textAlign: 'center' }}>
              <div id="aboutNeuralNet" style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}></div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                {[{ label: 'المدخلات (الدرجات)', color: '#1a365d' }, { label: 'الطبقات الخفية', color: '#4299e1' }, { label: 'المخرجات (التوصيات)', color: '#1a365d' }].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: item.color, display: 'inline-block' }}></span>
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="footer">
        <p className="footer-text">
          <span className="footer-brand">EDU-AI PRO</span> &nbsp;|&nbsp; المساعد التحليلي للدراسة<br/>
          المسابقة الوطنية للبرمجة والذكاء الاصطناعي 2026
        </p>
        <div className="footer-dots">
          <div className="footer-dot"></div>
          <div className="footer-dot"></div>
          <div className="footer-dot"></div>
        </div>
      </footer>
    </div>
  );
}
