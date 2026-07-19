// IPA (General American) + pronunciation audio engine for Blackletter.
// Audio: on-device speech synthesis (no bundled clips in this edition);
// the IPA text on screen is the authoritative pronunciation.

const IPA = {
jurist:"ˈdʒʊrɪst",juror:"ˈdʒʊrər",jurisprudence:"ˌdʒʊrɪsˈprudəns",jurisdiction:"ˌdʒʊrɪsˈdɪkʃən",perjury:"ˈpɜrdʒəri",abjure:"æbˈdʒʊr",adjure:"əˈdʒʊr",jurat:"ˈdʒʊræt","de jure":"di ˈdʒʊri",injurious:"ɪnˈdʒʊriəs",
legislate:"ˈlɛdʒɪsˌleɪt",legitimate:"ləˈdʒɪtəmɪt",privilege:"ˈprɪvəlɪdʒ",allege:"əˈlɛdʒ",legacy:"ˈlɛɡəsi",legate:"ˈlɛɡɪt",delegate:"ˈdɛləˌɡeɪt",relegate:"ˈrɛləˌɡeɪt",sacrilege:"ˈsækrəlɪdʒ",paralegal:"ˌpærəˈliɡəl",
verdict:"ˈvɜrdɪkt",edict:"ˈidɪkt",interdict:"ˈɪntərˌdɪkt",dictum:"ˈdɪktəm","obiter dictum":"ˈoʊbɪtər ˈdɪktəm",indict:"ɪnˈdaɪt",addict:"ˈædɪkt",malediction:"ˌmæləˈdɪkʃən",benediction:"ˌbɛnəˈdɪkʃən",contradict:"ˌkɑntrəˈdɪkt",
culpable:"ˈkʌlpəbəl",culprit:"ˈkʌlprɪt",exculpate:"ˈɛkskəlˌpeɪt",inculpate:"ˈɪnkəlˌpeɪt",exculpatory:"ɛkˈskʌlpəˌtɔri","mea culpa":"ˌmeɪə ˈkʊlpə",incriminate:"ɪnˈkrɪməˌneɪt",recrimination:"riˌkrɪməˈneɪʃən",criminology:"ˌkrɪməˈnɑlədʒi",decriminalize:"diˈkrɪmənəˌlaɪz",
testify:"ˈtɛstəˌfaɪ",testimony:"ˈtɛstəˌmoʊni",testament:"ˈtɛstəmənt",attest:"əˈtɛst",contest:"kənˈtɛst",incontestable:"ˌɪnkənˈtɛstəbəl",detest:"dɪˈtɛst",protest:"ˈproʊtɛst",intestate:"ɪnˈtɛsteɪt",testator:"tɛˈsteɪtər",
advocate:"ˈædvəkɪt",revoke:"rɪˈvoʊk",irrevocable:"ɪˈrɛvəkəbəl",invoke:"ɪnˈvoʊk",convoke:"kənˈvoʊk",equivocate:"ɪˈkwɪvəˌkeɪt",unequivocal:"ˌʌnɪˈkwɪvəkəl",provocation:"ˌprɑvəˈkeɪʃən",avocation:"ˌævəˈkeɪʃən",vociferous:"voʊˈsɪfərəs",
mandate:"ˈmændeɪt",remand:"rɪˈmænd",countermand:"ˈkaʊntərˌmænd",mandamus:"mænˈdeɪməs",demand:"dɪˈmænd",commandeer:"ˌkɑmənˈdɪr",manumit:"ˌmænjəˈmɪt",emancipate:"ɪˈmænsəˌpeɪt",maintenance:"ˈmeɪntənəns",mandatary:"ˈmændəˌtɛri",
statute:"ˈstætʃut","stare decisis":"ˈstɛri dɪˈsaɪsɪs",constitution:"ˌkɑnstɪˈtuʃən",restitution:"ˌrɛstɪˈtuʃən",destitute:"ˈdɛstɪˌtut",reinstate:"ˌriɪnˈsteɪt",circumstantial:"ˌsɜrkəmˈstænʃəl",instant:"ˈɪnstənt",status:"ˈstætəs",substitute:"ˈsʌbstɪˌtut",
prosecute:"ˈprɑsɪˌkjut",persecute:"ˈpɜrsɪˌkjut",sequester:"sɪˈkwɛstər","non sequitur":"nɑn ˈsɛkwɪtər",obsequious:"əbˈsikwiəs",subsequent:"ˈsʌbsɪkwənt",executor:"ɪɡˈzɛkjətər",execute:"ˈɛksɪˌkjut",pursuant:"pərˈsuənt",consecutive:"kənˈsɛkjətɪv",
capacity:"kəˈpæsɪti",exception:"ɪkˈsɛpʃən",caption:"ˈkæpʃən",captious:"ˈkæpʃəs",capias:"ˈkeɪpiəs",incipient:"ɪnˈsɪpiənt",percipient:"pərˈsɪpiənt",recipient:"rɪˈsɪpiənt",principal:"ˈprɪnsəpəl",intercept:"ˌɪntərˈsɛpt",
"habeas corpus":"ˈheɪbiəs ˈkɔrpəs",prohibit:"proʊˈhɪbɪt",exhibit:"ɪɡˈzɪbɪt",inhibit:"ɪnˈhɪbɪt",habitual:"həˈbɪtʃuəl",rehabilitate:"ˌrihəˈbɪlɪˌteɪt",habendum:"həˈbɛndəm",cohabit:"koʊˈhæbɪt",debenture:"dɪˈbɛntʃər",debtor:"ˈdɛtər",
inquest:"ˈɪnkwɛst",inquisition:"ˌɪnkwɪˈzɪʃən",requisition:"ˌrɛkwɪˈzɪʃən",querulous:"ˈkwɛrələs",perquisite:"ˈpɜrkwɪzɪt",disquisition:"ˌdɪskwɪˈzɪʃən",acquisitive:"əˈkwɪzɪtɪv",query:"ˈkwɪri",acquit:"əˈkwɪt",quietus:"kwaɪˈitəs",
judicial:"dʒuˈdɪʃəl",judicious:"dʒuˈdɪʃəs",adjudicate:"əˈdʒudɪˌkeɪt",adjudge:"əˈdʒʌdʒ",prejudice:"ˈprɛdʒədɪs","res judicata":"reɪs ˌdʒudɪˈkɑtə","sub judice":"sʌb ˈdʒudɪsi",extrajudicial:"ˌɛkstrədʒuˈdɪʃəl",judiciary:"dʒuˈdɪʃiˌɛri",injudicious:"ˌɪndʒuˈdɪʃəs",
probate:"ˈproʊbeɪt",probative:"ˈproʊbətɪv",probation:"proʊˈbeɪʃən",reprobate:"ˈrɛprəˌbeɪt",approbation:"ˌæprəˈbeɪʃən",probity:"ˈproʊbɪti",opprobrium:"əˈproʊbriəm",probable:"ˈprɑbəbəl",onus:"ˈoʊnəs",exonerate:"ɪɡˈzɑnəˌreɪt",
contract:"ˈkɑntrækt",retract:"rɪˈtrækt",protract:"proʊˈtrækt",intractable:"ɪnˈtræktəbəl",abstract:"ˈæbstrækt",tract:"trækt",pact:"pækt",compact:"ˈkɑmpækt",stricture:"ˈstrɪktʃər",distraint:"dɪˈstreɪnt",
fiduciary:"fɪˈduʃiˌɛri",affidavit:"ˌæfɪˈdeɪvɪt","bona fide":"ˈboʊnə faɪd",perfidy:"ˈpɜrfɪdi",confide:"kənˈfaɪd",diffident:"ˈdɪfɪdənt",fealty:"ˈfiəlti",affiant:"əˈfaɪənt",defiance:"dɪˈfaɪəns",fidelity:"fɪˈdɛlɪti",
mortgage:"ˈmɔrɡɪdʒ",moratorium:"ˌmɔrəˈtɔriəm",amortize:"ˈæmərˌtaɪz",mortmain:"ˈmɔrtmeɪn",moribund:"ˈmɔrɪˌbʌnd","post-mortem":"poʊst ˈmɔrtəm",demur:"dɪˈmɜr",demurrage:"dɪˈmɜrɪdʒ",wager:"ˈweɪdʒər",engage:"ɪnˈɡeɪdʒ",
malice:"ˈmælɪs",malfeasance:"mælˈfizəns",misfeasance:"mɪsˈfizəns",malefactor:"ˈmæləˌfæktər","malum in se":"ˈmæləm ɪn ˈseɪ",malpractice:"mælˈpræktɪs",malversation:"ˌmælvərˈseɪʃən",beneficiary:"ˌbɛnəˈfɪʃiˌɛri",benefactor:"ˈbɛnəˌfæktər",beneficence:"bəˈnɛfɪsəns",
adverse:"ædˈvɜrs",adversary:"ˈædvərˌsɛri",controvert:"ˈkɑntrəˌvɜrt",traverse:"trəˈvɜrs",animadversion:"ˌænəmædˈvɜrʒən",reversion:"rɪˈvɜrʒən",subvert:"səbˈvɜrt",perverse:"pərˈvɜrs",versus:"ˈvɜrsəs",inadvertent:"ˌɪnədˈvɜrtənt",
plea:"pli",plead:"plid",implead:"ɪmˈplid",placate:"ˈpleɪkeɪt",implacable:"ɪmˈplækəbəl",complacent:"kəmˈpleɪsənt",complaisant:"kəmˈpleɪzənt",placebo:"pləˈsiboʊ",plaint:"pleɪnt",plaintiff:"ˈpleɪntɪf",
mortgagor:"ˈmɔrɡɪdʒɔr",mortgagee:"ˌmɔrɡɪˈdʒi",bailor:"ˈbeɪlɔr",bailee:"beɪˈli",lessor:"ˈlɛsɔr",lessee:"lɛˈsi",grantor:"ˈɡræntɔr",grantee:"ɡrænˈti",obligor:"ˌɑblɪˈɡɔr",obligee:"ˌɑblɪˈdʒi",
tort:"tɔrt",tortfeasor:"ˈtɔrtˌfizər",estoppel:"ɛˈstɑpəl","voir dire":"vwɑr ˈdɪr",oyez:"oʊˈjeɪ",laches:"ˈlætʃɪz",demurrer:"dɪˈmɜrər",escrow:"ˈɛskroʊ",parol:"pəˈroʊl",venue:"ˈvɛnju",
autonomy:"ɔˈtɑnəmi",heteronomy:"ˌhɛtəˈrɑnəmi",antinomy:"ænˈtɪnəmi",antinomian:"ˌæntɪˈnoʊmiən",anomie:"ˈænəmi",plutocracy:"pluˈtɑkrəsi",kleptocracy:"klɛpˈtɑkrəsi",bureaucracy:"bjʊˈrɑkrəsi",syndicate:"ˈsɪndɪkɪt",theodicy:"θiˈɑdɪsi",
certiorari:"ˌsɜrʃiəˈrɛri",subpoena:"səˈpinə","quo warranto":"kwoʊ wəˈræntoʊ","coram nobis":"ˈkɔrəm ˈnoʊbɪs","ex parte":"ɛks ˈpɑrti","in camera":"ɪn ˈkæmərə","amicus curiae":"əˈmikəs ˈkjʊriˌaɪ","prima facie":"ˈpraɪmə ˈfeɪʃi","res ipsa loquitur":"reɪs ˈɪpsə ˈloʊkwɪtər","sua sponte":"ˈsuə ˈspɑnteɪ",
};

Object.assign(IPA, {
conjure:"ˈkɑndʒər",nonjuror:"nɑnˈdʒʊrər",jurisconsult:"ˌdʒʊrɪskənˈsʌlt",justiciar:"dʒʌˈstɪʃiər",privity:"ˈprɪvɪti",deprivation:"ˌdɛprɪˈveɪʃən",legalese:"ˌliɡəˈliz",collegial:"kəˈlidʒiəl",legist:"ˈlidʒɪst",
veridical:"vəˈrɪdɪkəl",predicate:"ˈprɛdɪkɪt",indite:"ɪnˈdaɪt",discriminate:"dɪˈskrɪməˌneɪt",criminate:"ˈkrɪməˌneɪt",incriminatory:"ɪnˈkrɪmənəˌtɔri",obtest:"ɑbˈtɛst",contestation:"ˌkɑntɛˈsteɪʃən",
evoke:"ɪˈvoʊk",univocal:"juˈnɪvəkəl",vouch:"vaʊtʃ",manacle:"ˈmænəkəl",commend:"kəˈmɛnd",demandant:"dɪˈmændənt",demise:"dɪˈmaɪz",constituent:"kənˈstɪtʃuənt",armistice:"ˈɑrmɪstɪs",interstice:"ɪnˈtɜrstɪs",obstacle:"ˈɑbstəkəl",
sequel:"ˈsikwəl",obsequies:"ˈɑbsɪkwiz",prosecutrix:"ˌprɑsɪˈkjutrɪks",suit:"sut",precept:"ˈprisɛpt",susceptible:"səˈsɛptəbəl",recaption:"riˈkæpʃən",occupant:"ˈɑkjəpənt",debit:"ˈdɛbɪt",habitation:"ˌhæbɪˈteɪʃən",endeavor:"ɪnˈdɛvər",
requiem:"ˈrɛkwiəm",quitclaim:"ˈkwɪtˌkleɪm",querist:"ˈkwɪrɪst",conquest:"ˈkɑŋkwɛst",judicature:"ˈdʒudɪkətʃər",prejudge:"priˈdʒʌdʒ",judicable:"ˈdʒudɪkəbəl",reproof:"rɪˈpruf",improbity:"ɪmˈproʊbɪti",onerous:"ˈoʊnərəs",
detraction:"dɪˈtrækʃən",astringent:"əˈstrɪndʒənt",constraint:"kənˈstreɪnt",stringent:"ˈstrɪndʒənt",confidant:"ˈkɑnfɪˌdɑnt",affiance:"əˈfaɪəns",confederate:"kənˈfɛdərɪt",demurrable:"dɪˈmɜrəbəl",mortuary:"ˈmɔrtʃuˌɛri",
maladroit:"ˌmæləˈdrɔɪt",feasible:"ˈfizəbəl",forfeit:"ˈfɔrfɪt",animosity:"ˌænəˈmɑsɪti",diversity:"dɪˈvɜrsɪti",unanimous:"juˈnænəməs","vice versa":"ˌvaɪsə ˈvɜrsə",placid:"ˈplæsɪd",plangent:"ˈplændʒənt",plaintive:"ˈpleɪntɪv",
assignee:"ˌæsaɪˈni",vendee:"vɛnˈdi",devisee:"dɪˌvaɪˈzi",promisee:"ˌprɑmɪˈsi",venireman:"vəˈnaɪrimən",parolee:"pəˌroʊˈli",attorney:"əˈtɜrni",torture:"ˈtɔrtʃər",retort:"rɪˈtɔrt",
technocracy:"tɛkˈnɑkrəsi",isonomy:"aɪˈsɑnəmi",theocracy:"θiˈɑkrəsi",gerontocracy:"ˌdʒɛrənˈtɑkrəsi",certify:"ˈsɜrtəˌfaɪ",amicable:"ˈæmɪkəbəl",colloquy:"ˈkɑləkwi",obloquy:"ˈɑbləkwi",spontaneous:"spɑnˈteɪniəs",interlocutory:"ˌɪntərˈlɑkjəˌtɔri",
jural:"ˈdʒʊrəl",justiciable:"dʒʌˈstɪʃəbəl","jus cogens":"jus ˈkoʊdʒɛnz",legalism:"ˈliɡəˌlɪzəm","lex loci":"lɛks ˈloʊsaɪ","lex fori":"lɛks ˈfɔraɪ","ipse dixit":"ˈɪpsi ˈdɪksɪt",valediction:"ˌvælɪˈdɪkʃən","flagrante delicto":"fləˈɡrænti dɪˈlɪktoʊ",criminalist:"ˈkrɪmənəlɪst",
"subpoena ad testificandum":"səˈpinə æd ˌtɛstɪfɪˈkændəm",advowson:"ædˈvaʊzən",amanuensis:"əˌmænjuˈɛnsɪs",mainprise:"ˈmeɪnˌpraɪz","status quo ante":"ˈstætəs kwoʊ ˈænti",restatement:"riˈsteɪtmənt",executory:"ɪɡˈzɛkjəˌtɔri","nolle prosequi":"ˈnɑli ˈprɑsɪˌkwaɪ",incapacitation:"ˌɪnkəˌpæsɪˈteɪʃən",
"corpus delicti":"ˈkɔrpəs dɪˈlɪktaɪ",quaere:"ˈkwɪri",perquisition:"ˌpɜrkwɪˈzɪʃən",adjudicative:"əˈdʒudɪˌkeɪtɪv","in rem":"ɪn ˈrɛm","res gestae":"reɪs ˈdʒɛsti","onus probandi":"ˈoʊnəs proʊˈbændaɪ",approbate:"ˈæproʊˌbeɪt",retraxit:"rɪˈtræksɪt",fideicommissum:"ˌfɪdiaɪkəˈmɪsəm",
"post-obit":"poʊst ˈoʊbɪt",misprision:"mɪsˈprɪʒən",maleficence:"məˈlɛfɪsəns",tergiversation:"ˌtɜrdʒɪvərˈseɪʃən","animus revertendi":"ˈænɪməs ˌrɛvərˈtɛndaɪ",interpleader:"ˈɪntərˌplidər",vendor:"ˈvɛndər","cestui que trust":"ˈsɛstwi kə ˈtrʌst",waiver:"ˈweɪvər",
replevin:"rɪˈplɛvɪn",trover:"ˈtroʊvər",detinue:"ˈdɛtɪˌnju",assumpsit:"əˈsʌmpsɪt",champerty:"ˈtʃæmpərti",barratry:"ˈbærətri",escheat:"ɛsˈtʃit",seisin:"ˈsizɪn",attainder:"əˈteɪndər",attorn:"əˈtɜrn",estovers:"ɛˈstoʊvərz",emblements:"ˈɛmbləmənts",puisne:"ˈpjuni",feoffment:"ˈfɛfmənt","venire facias":"vəˈnaɪri ˈfeɪʃiəs",
nomothetic:"ˌnɑməˈθɛtɪk",dicast:"ˈdɪkæst","nunc pro tunc":"nʌŋk proʊ ˈtʌŋk","in limine":"ɪn ˈlɪmɪni","duces tecum":"ˈdusiz ˈteɪkəm",gravamen:"ɡrəˈveɪmən",scienter:"saɪˈɛntər","ultra vires":"ˈʌltrə ˈvaɪriz",remittitur:"rɪˈmɪtɪtər",allocution:"ˌæləˈkjuʃən","cy pres":"si ˈpreɪ","per stirpes":"pər ˈstɜrpiz",usufruct:"ˈjuzəˌfrʌkt",subrogation:"ˌsʌbrəˈɡeɪʃən",novation:"noʊˈveɪʃən",
"in pari delicto":"ɪn ˈpɛraɪ dɪˈlɪktoʊ","pendente lite":"pɛnˈdɛnti ˈlaɪti","sui generis":"ˈsuaɪ ˈdʒɛnərɪs","pro hac vice":"proʊ hɑk ˈvitʃeɪ","de minimis":"di ˈmɪnɪmɪs","ejusdem generis":"iˈdʒʌsdɛm ˈdʒɛnərɪs","noscitur a sociis":"ˈnɑsɪtər ɑ ˈsoʊʃiɪs",supersedeas:"ˌsupərˈsidiəs",prothonotary:"proʊˈθɑnəˌtɛri","compos mentis":"ˈkɑmpəs ˈmɛntɪs",
});

/* ---------- pronunciation audio ---------- */
const SAY_ICON='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M11 4.5 5.8 8.6H2.6v6.8h3.2L11 19.5z" fill="currentColor"></path><path d="M14.8 8.7a4.7 4.7 0 0 1 0 6.6M17.8 5.9a8.8 8.8 0 0 1 0 12.2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"></path></svg>';
function ipaOf(w){ return IPA[w] ? '/'+IPA[w]+'/' : ''; }
function pronLine(w, pron){
  const ipa = ipaOf(w);
  const text = [ipa, pron].filter(Boolean).join('\u2002\u00b7\u2002');
  return '<div class="pron"><button class="say" type="button" data-say="'+w.replace(/"/g,'&quot;')+'" aria-label="Hear \u201c'+w+'\u201d">'+SAY_ICON+'</button><span class="pron-t">'+text+'</span></div>';
}

// Ranked preference of known-good en-US voices. Apple ships premium/enhanced
// variants of Ava, Zoe, Samantha (and Siri voices) that read words far more
// naturally than the compact default; iOS/macOS expose them once downloaded.
// Order: best-quality named voices first, then any en-US default as fallback.
const VOICE_RANK = [
  /Ava.*Premium/i, /Ava.*Enhanced/i, /Ava/i,
  /Zoe.*Premium/i, /Zoe.*Enhanced/i, /Zoe/i,
  /Samantha.*Enhanced/i, /Samantha/i,
  /Siri.*en[-_]?US/i, /Allison.*Enhanced/i, /Allison/i,
  /Nicky/i, /Google US English/i
];

let voicesReady = [];
let chosenVoice = null;
function pickVoice(){
  if(!voicesReady.length) return null;
  const enUS = voicesReady.filter(v=>v.lang && /^en[-_]US/i.test(v.lang));
  const pool = enUS.length ? enUS : voicesReady.filter(v=>v.lang && v.lang.slice(0,2).toLowerCase()==='en');
  for(const rx of VOICE_RANK){
    const hit = pool.find(v=>rx.test(v.name));
    if(hit) return hit;
  }
  // fall back to the platform's default en-US voice, then any en-US, then any English
  return pool.find(v=>v.default) || enUS[0] || pool[0] || null;
}
function loadVoices(){
  try{ voicesReady = speechSynthesis.getVoices() || []; }catch(e){ voicesReady = []; }
  chosenVoice = pickVoice();
}
if('speechSynthesis' in window){ loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

function speakWord(w, done){
  if(!('speechSynthesis' in window)){ done && done(); return; }
  if(!chosenVoice) chosenVoice = pickVoice();
  const u = new SpeechSynthesisUtterance(w);
  u.lang = 'en-US'; u.rate = 0.82; u.pitch = 1;
  if(chosenVoice) u.voice = chosenVoice;
  u.onend = u.onerror = ()=>{ done && done(); };
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

/* ---------- bundled human recordings ---------- */
// pronunciations: { "<word>": "data:audio/mpeg;base64,…" } — one clip per
// Rootstock word, loaded from pronunciations.js as window.PRONUNCIATIONS so it
// inlines cleanly into the standalone build (and works offline via the service
// worker in the live app). Preferred over on-device synthesis; TTS remains the
// fallback for any word without a clip (or if playback fails).
let PRON = (typeof window !== 'undefined' && window.PRONUNCIATIONS) || null;
const clipCache = {};
if(!PRON){
  fetch('pronunciations.json')
    .then(r => r.ok ? r.json() : null)
    .then(j => { PRON = j || {}; })
    .catch(() => { PRON = {}; });
}

function playClip(w, done){
  const src = PRON && (PRON[w] || PRON[String(w).toLowerCase()]);
  if(!src) return false;
  let a = clipCache[w];
  if(!a){ a = clipCache[w] = new Audio(src); a.preload = 'auto'; }
  let fell = false;
  const fallback = () => { if(fell) return; fell = true; speakWord(w, done); };
  a.onended = () => { done && done(); };
  a.onerror = fallback;
  try{ speechSynthesis.cancel(); }catch(e){}
  try{ a.pause(); a.currentTime = 0; }catch(e){}
  const p = a.play();
  if(p && p.catch) p.catch(fallback);
  return true;
}

function sayWord(w, btn){
  if(btn) btn.classList.add('saying');
  const done = ()=>{ if(btn) btn.classList.remove('saying'); };
  if(!playClip(w, done)) speakWord(w, done);
}

document.addEventListener('click', e=>{
  const b = e.target.closest && e.target.closest('[data-say]');
  if(b){ e.stopPropagation(); sayWord(b.dataset.say, b); }
});
