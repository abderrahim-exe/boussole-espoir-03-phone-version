import { useMemo, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowRight, BookOpen, Building2, ChevronDown, Compass, ExternalLink, HeartHandshake, Languages, MapPin, Menu, MessageCircle, Search, ShieldCheck, Sparkles, X } from 'lucide-react';

type Lang = 'fr' | 'ar';
type Copy = { fr: string; ar: string };
const c = (fr: string, ar: string): Copy => ({ fr, ar });

const navItems = [
  { id: 'accueil', label: c('Accueil', 'الرئيسية') },
  { id: 'assistant', label: c('Orientation', 'التوجيه') },
  { id: 'centres', label: c('Centres & séjour', 'المراكز والإقامة') },
  { id: 'associations', label: c('Associations', 'الجمعيات') },
  { id: 'ressources', label: c('Ressources', 'الموارد') },
];

const centres = [
  { name: c('Espace santé — Alger', 'فضاء الصحة — الجزائر'), type: c('Centre de soins', 'مركز رعاية'), address: c('Quartier de démonstration, Alger-Centre', 'حي تجريبي، الجزائر الوسطى'), wilaya: c('Alger', 'الجزائر') },
  { name: c('Maison relais — Oran', 'دار الإقامة — وهران'), type: c('Hébergement', 'إقامة'), address: c('Adresse de démonstration, Oran', 'عنوان تجريبي، وهران'), wilaya: c('Oran', 'وهران') },
  { name: c('Point d’information — Constantine', 'نقطة معلومات — قسنطينة'), type: c('Information', 'معلومات'), address: c('Lieu de démonstration, Constantine', 'مكان تجريبي، قسنطينة'), wilaya: c('Constantine', 'قسنطينة') },
  { name: c('Maison d’accueil — Tizi Ouzou', 'دار استقبال — تيزي وزو'), type: c('Hébergement', 'إقامة'), address: c('Adresse de démonstration, Tizi Ouzou', 'عنوان تجريبي، تيزي وزو'), wilaya: c('Tizi Ouzou', 'تيزي وزو') },
];
const associations = [
  { name: c('Cercle d’écoute — Alger', 'حلقة الإصغاء — الجزائر'), kind: c('Écoute & soutien', 'الإصغاء والدعم'), detail: c('Entrée de démonstration — renseignements à confirmer.', 'بيانات تجريبية — يجب تأكيد المعلومات.') },
  { name: c('Réseau proches — Oran', 'شبكة الأقارب — وهران'), kind: c('Soutien aux proches', 'دعم الأقارب'), detail: c('Entrée de démonstration — renseignements à confirmer.', 'بيانات تجريبية — يجب تأكيد المعلومات.') },
  { name: c('Relais pratique — Constantine', 'دعم عملي — قسنطينة'), kind: c('Aide pratique', 'مساعدة عملية'), detail: c('Entrée de démonstration — renseignements à confirmer.', 'بيانات تجريبية — يجب تأكيد المعلومات.') },
  { name: c('Groupe de parole — Tlemcen', 'مجموعة حوار — تلمسان'), kind: c('Écoute & soutien', 'الإصغاء والدعم'), detail: c('Entrée de démonstration — renseignements à confirmer.', 'بيانات تجريبية — يجب تأكيد المعلومات.') },
];
const resources = [
  { id: 'questions', title: c('Préparer ses questions pour un rendez-vous', 'تحضير الأسئلة للموعد'), category: c('Parcours de soins', 'مسار الرعاية'), body: c('Quelques repères pour noter ce que vous souhaitez demander à votre équipe de santé.', 'إرشادات لتدوين ما ترغبون في سؤاله لفريقكم الصحي.') },
  { id: 'proches', title: c('Être présent pour un proche', 'كيف نساند شخصاً قريباً'), category: c('Pour les proches', 'للأقارب'), body: c('Des pistes simples pour écouter, proposer de l’aide et respecter le rythme de chacun.', 'أفكار بسيطة للإصغاء وعرض المساعدة واحترام إيقاع كل شخص.') },
  { id: 'droits', title: c('Organiser ses documents et démarches', 'تنظيم الوثائق والإجراءات'), category: c('Vie pratique', 'الحياة اليومية'), body: c('Une liste de départ pour rassembler les documents utiles et demander un accompagnement.', 'قائمة أولية لجمع الوثائق المفيدة وطلب المرافقة.') },
  { id: 'emotions', title: c('Faire une place à ses émotions', 'إفساح المجال للمشاعر'), category: c('Bien-être', 'الرفاه'), body: c('Des idées de conversation pour partager ses ressentis avec une personne de confiance.', 'أفكار للحوار ومشاركة المشاعر مع شخص تثقون به.') },
  { id: 'vocabulaire', title: c('Comprendre les mots entendus en consultation', 'فهم المصطلحات في الاستشارة'), category: c('Parcours de soins', 'مسار الرعاية'), body: c('Notez les termes qui vous questionnent et demandez une explication à un professionnel.', 'دوّنوا المصطلحات التي تثير تساؤلكم واطلبوا شرحها من مختص.') },
];
const categories = [c('Toutes', 'الكل'), c('Parcours de soins', 'مسار الرعاية'), c('Pour les proches', 'للأقارب'), c('Vie pratique', 'الحياة اليومية'), c('Bien-être', 'الرفاه')];

function App() {
  const [lang, setLang] = useState<Lang>('fr');
  const [centreSearch, setCentreSearch] = useState('');
  const [centreType, setCentreType] = useState('all');
  const [associationKind, setAssociationKind] = useState('all');
  const [resourceSearch, setResourceSearch] = useState('');
  const [resourceCategory, setResourceCategory] = useState('all');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<Copy | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const ar = lang === 'ar';
  const text = (value: Copy) => value[lang];
  const centreTypes = useMemo(() => Array.from(new Map(centres.map(x => [x.type.fr, x.type])).values()), []);
  const associationKinds = useMemo(() => Array.from(new Map(associations.map(x => [x.kind.fr, x.kind])).values()), []);
  const visibleCentres = centres.filter(item => {
    const haystack = `${item.name.fr} ${item.name.ar} ${item.address.fr} ${item.address.ar} ${item.wilaya.fr} ${item.wilaya.ar}`.toLocaleLowerCase();
    return haystack.includes(centreSearch.toLocaleLowerCase()) && (centreType === 'all' || item.type.fr === centreType);
  });
  const visibleAssociations = associations.filter(item => associationKind === 'all' || item.kind.fr === associationKind);
  const visibleResources = resources.filter(item => {
    const haystack = `${item.title.fr} ${item.title.ar} ${item.body.fr} ${item.body.ar} ${item.category.fr} ${item.category.ar}`.toLocaleLowerCase();
    return haystack.includes(resourceSearch.toLocaleLowerCase()) && (resourceCategory === 'all' || item.category.fr === resourceCategory);
  });
  const answerAssistant = (raw: string) => {
    const q = raw.toLocaleLowerCase();
    if (/rendez|question|موعد|سؤال/.test(q)) setAnswer(c('Vous pouvez noter vos questions avant le rendez-vous et demander à l’équipe de santé de reformuler tout point qui reste flou. Pour une décision personnelle, adressez-vous à un professionnel qualifié.', 'يمكنكم تدوين أسئلتكم قبل الموعد وطلب توضيح أي نقطة غير مفهومة من فريق الرعاية. للقرارات الشخصية، تواصلوا مع مختص مؤهل.'));
    else if (/proche|famille|aider|support|قريب|عائلة|مساعدة/.test(q)) setAnswer(c('Vous pouvez demander à la personne concernée quel type de présence lui convient, écouter sans presser et proposer une aide concrète. Une association locale peut parfois orienter vers un soutien adapté — vérifiez toujours les informations.', 'يمكنكم سؤال الشخص عمّا يناسبه، والإصغاء دون استعجال، وعرض مساعدة عملية. قد تساعد جمعية محلية في التوجيه — يرجى التحقق من المعلومات دائماً.'));
    else if (/centre|adresse|héberg|logement|مركز|عنوان|إقامة/.test(q)) setAnswer(c('La liste de démonstration des centres et hébergements est plus bas. Ses entrées ne sont pas vérifiées : confirmez directement chaque adresse et disponibilité avant tout déplacement.', 'تجدون أدناه قائمة تجريبية للمراكز والإقامة. المعلومات غير مؤكدة؛ تحققوا مباشرة من العنوان والتوفر قبل التنقل.'));
    else setAnswer(c('Je peux aider à repérer les rubriques de ce site : préparer un rendez-vous, soutenir un proche ou consulter les entrées de démonstration. Je ne peux pas évaluer une situation personnelle. Pour toute question de santé, contactez votre équipe soignante ou un professionnel qualifié.', 'يمكنني مساعدتكم في العثور على أقسام الموقع: التحضير للموعد، مساندة قريب، أو الاطلاع على البيانات التجريبية. لا أقيّم الحالات الشخصية. لأي سؤال صحي، تواصلوا مع فريق الرعاية أو مختص مؤهل.'));
  };
  const submitQuestion = (event: FormEvent) => {
    event.preventDefault();
    if (!question.trim()) return;
    answerAssistant(question.trim());
    setQuestion('');
  };
  const mapHref = (item: typeof centres[number]) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.name[lang]} ${item.address[lang]} ${item.wilaya[lang]}`)}`;

  return (
    <main className={`site-shell min-h-[100dvh] ${ar ? 'arabic' : ''}`} dir={ar ? 'rtl' : 'ltr'} lang={lang}>
      <header className="sticky top-0 z-50 border-b border-[#d9d6cb] bg-[#f6f3e9]/95 backdrop-blur-md">
        <div className="section-wrap flex min-h-[76px] items-center justify-between gap-4">
          <a href="#accueil" aria-label="Boussole Espoir, accueil" data-testid="link-brand" className="flex items-center gap-3 no-underline text-[#203b35]">
            <span className="grid size-10 place-items-center rounded-full bg-[#285d50] text-[#f6f3e9]"><Compass size={21} /></span>
            <span className="leading-tight"><strong className="block text-[14px] font-extrabold tracking-[-.03em] md:text-[16px]">Boussole Espoir</strong><span className="text-[12px] text-[#9a5c48]">بوصلة أمل</span></span>
          </a>
          <nav aria-label={ar ? 'التنقل الرئيسي' : 'Navigation principale'} className={`hidden items-center gap-5 lg:flex ${ar ? 'arabic' : ''}`}>
            {navItems.map(item => <a key={item.id} href={`#${item.id}`} data-testid={`nav-${item.id}`} className="text-[13px] font-semibold text-[#45635b] transition-colors hover:text-[#a95d45]">{text(item.label)}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setLang(ar ? 'fr' : 'ar')} aria-label={ar ? 'Passer au français' : 'التبديل إلى العربية'} data-testid="button-language-toggle" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#c9cec3] px-3 text-sm font-bold text-[#285d50] hover:bg-[#e9eee6]"><Languages size={16}/><span>{ar ? 'FR' : 'عربي'}</span></button>
            <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? (ar ? 'إغلاق القائمة' : 'Fermer le menu') : (ar ? 'فتح القائمة' : 'Ouvrir le menu')} data-testid="button-mobile-menu" className="grid size-10 place-items-center rounded-full border border-[#c9cec3] text-[#285d50] lg:hidden">{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button>
          </div>
        </div>
        {menuOpen && <nav aria-label={ar ? 'التنقل الرئيسي' : 'Navigation principale'} className="section-wrap grid gap-1 border-t border-[#dedbd1] py-3 lg:hidden">{navItems.map(item => <a onClick={() => setMenuOpen(false)} key={item.id} href={`#${item.id}`} data-testid={`mobile-nav-${item.id}`} className="rounded-lg px-3 py-2.5 font-semibold text-[#285d50] hover:bg-[#e9eee6]">{text(item.label)}</a>)}</nav>}
      </header>

      <section id="accueil" className="relative overflow-hidden bg-[#e9eee6]">
        <div className="pointer-events-none absolute -right-24 -top-32 size-[440px] rounded-full border border-[#9aab9e]/40" />
        <div className="pointer-events-none absolute -right-8 -top-16 size-[310px] rounded-full border border-[#9aab9e]/30" />
        <div className="section-wrap grid min-h-[590px] items-center gap-12 py-16 md:grid-cols-[1.15fr_.85fr] md:py-24">
          <div className="fade-up relative z-10">
            <p className="eyebrow mb-5">{ar ? 'مساحة للتوجيه والمساندة' : 'Un espace pour s’orienter et souffler'}</p>
            <h1 className="max-w-[760px] font-serif text-[clamp(2.7rem,6vw,5.2rem)] font-semibold leading-[1.04] tracking-[-.065em] text-[#203b35]">
              {ar ? <>خطوة بخطوة،<br/><span className="text-[#a95d45]">لست وحدك.</span></> : <>Un repère,<br/><span className="text-[#a95d45]">à votre rythme.</span></>}
            </h1>
            <p className="mt-7 max-w-[570px] text-lg leading-8 text-[#49635b]">{ar ? 'معلومات ومصادر توجيه محلية للأشخاص المصابين بالسرطان وأحبائهم في الجزائر.' : 'Des informations et des pistes d’orientation pour les personnes vivant avec un cancer et leurs proches, en Algérie.'}</p>
            <p className="mt-3 max-w-[545px] text-sm leading-6 text-[#596f67]">{ar ? 'هذه المنصة للتوجيه والمعلومات العامة، وليست رعاية طبية.' : 'Cette plateforme informe et oriente ; elle ne fournit pas de soins médicaux.'}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#assistant" data-testid="link-start-orientation" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#285d50] px-6 font-bold text-[#f6f3e9] transition-transform hover:-translate-y-0.5">{ar ? 'ابدأ التوجيه' : 'Trouver un repère'} <ArrowRight size={17}/></a>
              <a href="#accueil-how" data-testid="link-how-it-works" className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-semibold text-[#285d50] hover:bg-white/50">{ar ? 'كيف تعمل المنصة' : 'Comment ça marche'} <ArrowDown size={16}/></a>
            </div>
            <div className="mt-9 flex items-center gap-3 text-sm text-[#49635b]"><ShieldCheck size={19} className="text-[#285d50]"/><span>{ar ? 'لا نطلب معلومات صحية شخصية ولا نخزنها.' : 'Aucune donnée de santé personnelle n’est demandée ni enregistrée.'}</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-[420px]">
            <div className="soft-grid absolute inset-5 rotate-3 rounded-[42%_58%_54%_46%] opacity-[.14]" />
            <div className="relative flex aspect-square items-center justify-center rounded-[44%_56%_48%_52%] bg-[#d2dfd4]">
              <div className="absolute inset-[12%] rounded-[52%_48%_48%_52%] border border-[#285d50]/25" />
              <div className="absolute inset-[23%] rounded-full border border-[#285d50]/20" />
              <div className="grid size-[150px] place-items-center rounded-full bg-[#285d50] text-[#f6f3e9] shadow-[0_18px_45px_rgba(32,59,53,.18)]"><Compass size={65} strokeWidth={1.2}/></div>
              <span className="absolute left-[10%] top-[21%] size-3 rounded-full bg-[#c8755b]"/>
              <span className="absolute right-[12%] top-[30%] size-2 rounded-full bg-[#c8755b]"/>
              <span className="absolute bottom-[16%] left-[25%] size-2.5 rounded-full bg-[#c8755b]"/>
              <div className="absolute bottom-[7%] right-[1%] rounded-2xl border border-[#cfd7cc] bg-[#f8f6ee] px-4 py-3 shadow-sm"><span className="block text-xs font-semibold text-[#687b72]">{ar ? 'معلومة محلية' : 'Un point de départ'}</span><span className="text-sm font-bold text-[#285d50]">{ar ? 'بلطف ووضوح' : 'À votre rythme'}</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="accueil-how" className="section-wrap py-14">
        <div className="grid gap-8 border-b border-[#d9d6cb] pb-14 md:grid-cols-[.8fr_1.2fr] md:items-end">
          <div><p className="eyebrow">{ar ? 'كيف تعمل' : 'Comment ça marche'}</p><h2 className="mt-3 max-w-sm font-serif text-3xl font-semibold leading-tight tracking-[-.04em]">{ar ? 'معلومات، لا تشخيص.' : 'Des repères, pas des diagnostics.'}</h2></div>
          <div className="grid gap-5 sm:grid-cols-3">
            {[c('Posez une question générale', 'اطرح سؤالاً عاماً'), c('Explorez des entrées à vérifier', 'اطّلع على بيانات يجب التحقق منها'), c('Choisissez votre prochain pas', 'اختر خطوتك التالية')].map((step, i) => <div key={i} className="flex gap-3"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#dbe5db] text-sm font-bold text-[#285d50]">0{i+1}</span><p className="pt-1 text-sm font-semibold leading-5 text-[#49635b]">{text(step)}</p></div>)}
          </div>
        </div>
      </section>

      <section id="assistant" className="section-pad bg-[#f0ede3]">
        <div className="section-wrap grid gap-12 md:grid-cols-[.78fr_1.22fr]">
          <div className="pt-2"><p className="eyebrow">{ar ? 'توجيه محلي' : 'Orientation locale'}</p><h2 className="mt-4 font-serif text-4xl font-semibold tracking-[-.05em]">{ar ? 'اسأل، وسنرشدك.' : 'Une question ?'}</h2><p className="mt-5 max-w-md leading-7 text-[#526a61]">{ar ? 'إجابات عامة ومحدودة، معدّة مسبقاً ومحفوظة محلياً. لا توجد إجابات طبية أو تشخيص.' : 'Des réponses générales, prédéfinies et locales. Pas de diagnostic, pas de conseil médical, pas de décision à votre place.'}</p><div className="mt-6 flex gap-3 rounded-xl border border-[#d8d8ca] bg-[#f8f6ee] p-4 text-sm leading-6 text-[#526a61]"><ShieldCheck className="mt-0.5 shrink-0 text-[#285d50]" size={19}/><p>{ar ? 'للقرارات المتعلقة برعايتك، تواصل مع مهني صحي مؤهل.' : 'Pour une décision concernant votre santé, contactez un professionnel de santé qualifié.'}</p></div>
            <div className="mt-6 flex flex-wrap gap-2">{[c('Préparer un rendez-vous', 'التحضير لموعد'), c('Soutenir un proche', 'مساندة قريب'), c('Trouver un centre', 'البحث عن مركز')].map((prompt, i) => <button key={i} onClick={() => { answerAssistant(prompt[lang]); }} data-testid={`button-assistant-prompt-${i+1}`} className="rounded-full border border-[#bfcac0] px-3.5 py-2 text-sm font-semibold text-[#285d50] hover:bg-[#e1e9df]">{text(prompt)}</button>)}</div>
          </div>
          <div className="overflow-hidden rounded-[24px] border border-[#d8d8ca] bg-[#faf9f4] shadow-[0_18px_50px_rgba(32,59,53,.06)]">
            <div className="flex items-center justify-between border-b border-[#e2dfd5] px-5 py-4"><div className="flex items-center gap-3"><div className="grid size-10 place-items-center rounded-full bg-[#e0e9e0] text-[#285d50]"><MessageCircle size={19}/></div><div><p className="font-bold">{ar ? 'مساعد التوجيه' : 'Assistant d’orientation'}</p><p className="text-xs text-[#718078]">{ar ? 'إجابات محلية عامة' : 'Réponses générales locales'}</p></div></div><Sparkles className="text-[#a95d45]" size={18}/></div>
            <div className="min-h-[250px] space-y-4 p-5" aria-live="polite" data-testid="assistant-response-area">
              <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-[#e9eee6] p-4 text-sm leading-6 text-[#36574d]" data-testid="text-assistant-welcome">{ar ? 'مرحباً. ما الذي تبحث عنه؟ أستطيع مشاركة معلومات عامة فقط.' : 'Bonjour. Que cherchez-vous ? Je peux partager des repères d’information générale.'}</div>
              {answer && <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-[#285d50] p-4 text-sm leading-6 text-[#f6f3e9]" data-testid="text-assistant-answer">{text(answer)}</div>}
            </div>
            <form onSubmit={submitQuestion} className="flex gap-2 border-t border-[#e2dfd5] p-4">
              <label className="sr-only" htmlFor="assistant-question">{ar ? 'اكتب سؤالاً عاماً' : 'Écrivez une question générale'}</label>
              <input id="assistant-question" value={question} onChange={e => setQuestion(e.target.value)} placeholder={ar ? 'اكتب سؤالاً عاماً...' : 'Écrivez une question générale…'} data-testid="input-assistant-question" className="min-w-0 flex-1 rounded-xl border border-[#ccd2c8] bg-white px-4 py-3 text-sm text-[#203b35] placeholder:text-[#87938c]"/>
              <button type="submit" aria-label={ar ? 'إرسال السؤال' : 'Envoyer la question'} data-testid="button-assistant-send" className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#285d50] text-white hover:bg-[#204b41]"><ArrowRight size={18}/></button>
            </form>
          </div>
        </div>
      </section>

      <section id="centres" className="section-pad">
        <div className="section-wrap">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="eyebrow">{ar ? 'المراكز والإقامة' : 'Centres & hébergement'}</p><h2 className="mt-3 font-serif text-4xl font-semibold tracking-[-.05em]">{ar ? 'ابحث عن مكان.' : 'Repérer un lieu.'}</h2><p className="mt-3 max-w-xl leading-6 text-[#596f67]">{ar ? 'بيانات توضيحية للعرض فقط وليست دليلاً موثقاً.' : 'Des entrées de démonstration, pour montrer comment se repérer.'}</p></div><span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#eee0d5] px-4 py-2 text-sm font-bold text-[#8a4c39]"><ShieldCheck size={16}/>{ar ? 'يجب تأكيد التفاصيل' : 'Détails à confirmer'}</span></div>
          <div className="mt-7 rounded-2xl border border-[#e0c8b9] bg-[#f5e9df] px-4 py-3 text-sm leading-6 text-[#744a39]" role="note" data-testid="notice-centres-demo">{ar ? 'جميع المراكز ومعلومات الإقامة أدناه أمثلة توضيحية. ليست معلومات خدمات حقيقية؛ يجب التحقق من كل التفاصيل قبل استخدامها.' : 'Chaque centre ou hébergement ci-dessous est une entrée de démonstration. Ces informations ne décrivent pas des services réels ; confirmez chaque détail avant toute utilisation.'}</div>
          <div className="mt-6 grid gap-3 md:grid-cols-[1fr_240px]">
            <div className="relative"><Search className={`absolute top-1/2 -translate-y-1/2 text-[#78877f] ${ar ? 'right-4' : 'left-4'}`} size={18}/><label className="sr-only" htmlFor="centre-search">{ar ? 'ابحث عن مركز أو ولاية أو عنوان' : 'Rechercher un centre, une wilaya ou une adresse'}</label><input id="centre-search" value={centreSearch} onChange={e => setCentreSearch(e.target.value)} data-testid="input-centre-search" placeholder={ar ? 'ابحث بالاسم أو العنوان أو الولاية' : 'Nom, adresse ou wilaya'} className={`h-12 w-full rounded-xl border border-[#ccd2c8] bg-[#fbfaf5] ${ar ? 'pr-11 pl-4' : 'pl-11 pr-4'}`}/></div>
            <div className="relative"><label className="sr-only" htmlFor="centre-type">{ar ? 'نوع المكان' : 'Type de lieu'}</label><select id="centre-type" value={centreType} onChange={e => setCentreType(e.target.value)} data-testid="select-centre-type" className="h-12 w-full appearance-none rounded-xl border border-[#ccd2c8] bg-[#fbfaf5] px-4 text-sm"><option value="all">{ar ? 'كل الأنواع' : 'Tous les types'}</option>{centreTypes.map(type => <option key={type.fr} value={type.fr}>{text(type)}</option>)}</select><ChevronDown className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#667b72] ${ar ? 'left-4' : 'right-4'}`} size={17}/></div>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2" aria-live="polite" data-testid="centres-results">
            {visibleCentres.map((item, i) => <article key={item.name.fr} data-testid={`card-centre-${i+1}`} className="rounded-2xl border border-[#dedbd1] bg-[#fbfaf5] p-5 transition-transform hover:-translate-y-0.5">
              <div className="flex items-start justify-between gap-4"><div className="flex items-start gap-3"><div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e5ece4] text-[#285d50]"><Building2 size={19}/></div><div><span className="text-xs font-bold uppercase tracking-wide text-[#a95d45]">{text(item.type)}</span><h3 className="mt-1 text-lg font-bold">{text(item.name)}</h3></div></div><span className="rounded-full bg-[#f1e5dc] px-2.5 py-1 text-[11px] font-bold text-[#86523f]">{ar ? 'تجريبي' : 'Démo'}</span></div>
              <p className="mt-4 flex items-start gap-2 text-sm leading-5 text-[#596f67]"><MapPin size={16} className="mt-0.5 shrink-0"/><span>{text(item.address)} · {text(item.wilaya)}</span></p>
              <a href={mapHref(item)} target="_blank" rel="noreferrer" data-testid={`link-centre-map-${i+1}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#285d50] underline decoration-[#a9beb0] underline-offset-4 hover:text-[#a95d45]">{ar ? 'ابحث في خرائط Google' : 'Rechercher sur Google Maps'} <ExternalLink size={14}/></a>
            </article>)}
            {visibleCentres.length === 0 && <div className="col-span-full rounded-2xl border border-dashed border-[#bcc8bd] p-8 text-center" data-testid="empty-centres"><MapPin className="mx-auto text-[#789087]" size={24}/><p className="mt-3 font-semibold">{ar ? 'لا توجد نتائج مطابقة.' : 'Aucun résultat correspondant.'}</p><button onClick={() => { setCentreSearch(''); setCentreType('all'); }} data-testid="button-reset-centres" className="mt-2 text-sm font-bold text-[#285d50] underline">{ar ? 'إعادة ضبط البحث' : 'Effacer les filtres'}</button></div>}
          </div>
        </div>
      </section>

      <section id="associations" className="section-pad bg-[#e9eee6]">
        <div className="section-wrap">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end"><div><p className="eyebrow">{ar ? 'دعم ومساندة' : 'Soutien & liens'}</p><h2 className="mt-3 font-serif text-4xl font-semibold tracking-[-.05em]">{ar ? 'لا تبقى وحدك.' : 'Des relais à découvrir.'}</h2><p className="mt-3 max-w-xl leading-6 text-[#526a61]">{ar ? 'أمثلة مصنفة حسب نوع المساندة، وليست توصيات.' : 'Des exemples classés par type d’aide, sans recommandation de service.'}</p></div><div className="relative w-full md:w-[280px]"><label className="sr-only" htmlFor="association-kind">{ar ? 'نوع المساعدة' : 'Type d’aide'}</label><select id="association-kind" value={associationKind} onChange={e => setAssociationKind(e.target.value)} data-testid="select-association-kind" className="h-12 w-full appearance-none rounded-xl border border-[#cbd4ca] bg-[#f8f7f0] px-4 text-sm"><option value="all">{ar ? 'كل أنواع الدعم' : 'Tous les types de soutien'}</option>{associationKinds.map(kind => <option key={kind.fr} value={kind.fr}>{text(kind)}</option>)}</select><ChevronDown className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#667b72] ${ar ? 'left-4' : 'right-4'}`} size={17}/></div></div>
          <div className="mt-7 rounded-2xl border border-[#e0c8b9] bg-[#f5e9df] px-4 py-3 text-sm leading-6 text-[#744a39]" role="note" data-testid="notice-associations-demo">{ar ? 'جميع الجمعيات أدناه أمثلة توضيحية وليست بيانات حقيقية مؤكدة. يجب التحقق من التفاصيل قبل الاعتماد عليها.' : 'Toutes les associations ci-dessous sont des entrées de démonstration, non vérifiées. Confirmez leurs informations avant de vous y fier.'}</div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite" data-testid="associations-results">
            {visibleAssociations.map((item, i) => <article key={item.name.fr} data-testid={`card-association-${i+1}`} className="flex min-h-[210px] flex-col rounded-2xl border border-[#d2dace] bg-[#f8f7f0] p-5"><div className="flex items-center justify-between gap-3"><span className="grid size-10 place-items-center rounded-xl bg-[#dce7dc] text-[#285d50]"><HeartHandshake size={19}/></span><span className="rounded-full bg-white/70 px-3 py-1.5 text-xs font-bold text-[#48645a]">{text(item.kind)}</span></div><h3 className="mt-5 text-lg font-bold">{text(item.name)}</h3><p className="mt-2 text-sm leading-5 text-[#6c7c73]">{text(item.detail)}</p><span className="mt-auto pt-4 text-[11px] font-bold uppercase tracking-wider text-[#a95d45]">{ar ? 'بيانات تجريبية' : 'Entrée de démonstration'}</span></article>)}
            {visibleAssociations.length === 0 && <div className="col-span-full py-10 text-center" data-testid="empty-associations"><p className="font-semibold">{ar ? 'لا توجد نتائج.' : 'Aucun résultat.'}</p></div>}
          </div>
        </div>
      </section>

      <section id="ressources" className="section-pad">
        <div className="section-wrap">
          <div className="grid gap-8 md:grid-cols-[1fr_.8fr] md:items-end"><div><p className="eyebrow">{ar ? 'مكتبة الموارد' : 'Bibliothèque de ressources'}</p><h2 className="mt-3 font-serif text-4xl font-semibold tracking-[-.05em]">{ar ? 'للمعلومة مساحة.' : 'Lire à son rythme.'}</h2><p className="mt-3 max-w-lg leading-6 text-[#596f67]">{ar ? 'محتوى عام للتفكير والتحضير، وليس بديلاً عن التوجيه المهني.' : 'Des contenus généraux pour réfléchir et se préparer, sans remplacer un accompagnement professionnel.'}</p></div><div className="relative"><Search className={`absolute top-1/2 -translate-y-1/2 text-[#78877f] ${ar ? 'right-4' : 'left-4'}`} size={18}/><label htmlFor="resource-search" className="sr-only">{ar ? 'ابحث في الموارد' : 'Rechercher dans les ressources'}</label><input id="resource-search" value={resourceSearch} onChange={e => setResourceSearch(e.target.value)} data-testid="input-resource-search" placeholder={ar ? 'ابحث في الموارد...' : 'Rechercher une ressource…'} className={`h-12 w-full rounded-xl border border-[#ccd2c8] bg-[#fbfaf5] ${ar ? 'pr-11 pl-4' : 'pl-11 pr-4'}`} /></div></div>
          <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="group" aria-label={ar ? 'تصنيف الموارد' : 'Catégories de ressources'}>{categories.map(category => <button key={category.fr} onClick={() => setResourceCategory(category.fr === 'Toutes' ? 'all' : category.fr)} aria-pressed={resourceCategory === (category.fr === 'Toutes' ? 'all' : category.fr)} data-testid={`button-resource-category-${category.fr.toLocaleLowerCase().replaceAll(' ', '-')}`} className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${resourceCategory === (category.fr === 'Toutes' ? 'all' : category.fr) ? 'bg-[#285d50] text-[#f6f3e9]' : 'border border-[#d2d7cd] bg-[#fbfaf5] text-[#526a61] hover:bg-[#e9eee6]'}`}>{text(category)}</button>)}</div>
          <div className="mt-4 grid gap-4 md:grid-cols-2" aria-live="polite" data-testid="resources-results">
            {visibleResources.map((item, i) => <article key={item.id} data-testid={`card-resource-${item.id}`} className="group flex gap-4 rounded-2xl border border-[#dedbd1] bg-[#fbfaf5] p-5 transition-colors hover:bg-[#f0ede3]"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#e6ece4] text-[#285d50]"><BookOpen size={19}/></span><div><span className="text-xs font-bold uppercase tracking-wide text-[#a95d45]">{text(item.category)}</span><h3 className="mt-1 text-lg font-bold leading-6">{text(item.title)}</h3><p className="mt-2 text-sm leading-6 text-[#63766e]">{text(item.body)}</p></div></article>)}
            {visibleResources.length === 0 && <div className="col-span-full rounded-2xl border border-dashed border-[#bcc8bd] p-9 text-center" data-testid="empty-resources"><BookOpen className="mx-auto text-[#789087]" size={25}/><p className="mt-3 font-semibold">{ar ? 'لم نعثر على موارد مطابقة.' : 'Aucune ressource trouvée.'}</p><button onClick={() => { setResourceSearch(''); setResourceCategory('all'); }} data-testid="button-reset-resources" className="mt-2 text-sm font-bold text-[#285d50] underline">{ar ? 'عرض كل الموارد' : 'Voir toutes les ressources'}</button></div>}
          </div>
        </div>
      </section>

      <footer className="bg-[#203b35] py-10 text-[#f6f3e9]">
        <div className="section-wrap flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><div className="font-bold">Boussole Espoir <span className="px-1 text-[#d18b71]">|</span> بوصلة أمل</div><p className="mt-2 max-w-lg text-sm leading-6 text-[#c7d4cc]">{ar ? 'منصة توجيه ومعلومات عامة. ليست خدمة رعاية صحية.' : 'Une plateforme d’information et d’orientation générale. Pas un service de soins.'}</p></div><a href="#accueil" data-testid="link-back-to-top" className="inline-flex items-center gap-2 text-sm font-semibold text-[#dbe6dc] hover:text-white">{ar ? 'العودة للأعلى' : 'Retour en haut'} <ArrowDown className="rotate-180" size={16}/></a></div>
      </footer>
    </main>
  );
}

export default App;
