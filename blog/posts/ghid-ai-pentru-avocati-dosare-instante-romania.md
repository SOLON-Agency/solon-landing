---
title: "Ghid AI pentru avocați în dosare și instanțe"
date: "2026-12-27"
slug: "ghid-ai-pentru-avocati-dosare-instante-romania"
description: "Ghid practic despre folosirea AI de către avocații din România: reguli, prompturi verificate, riscuri și unelte legaltech."
read_time: 12
categories: ["legaltech", "digitalizare", "securitate"]
tags: ["inteligență artificială", "avocați", "legaltech", "prompturi juridice", "instanțe", "gdpr", "secret profesional"]
cluster: "ai-juridic"
---

# Ghid AI pentru avocați în dosare și instanțe

Pe 21 decembrie 2026, sistemul judiciar din Anglia și Țara Galilor (Courts and Tribunals Judiciary) a publicat un [ghid practic de prompturi AI](https://www.judiciary.uk/guidance-and-resources/artificial-intelligence/) și o [Îndrumare Prezidențială dedicată utilizării inteligenței artificiale](https://www.judiciary.uk/wp-content/uploads/2026/12/Presidential-Guidance-The-Use-of-Artificial-Intelligence.pdf) în fața tribunalelor de muncă. Documentul nu interzice inteligența artificială, dar stabilește reguli concrete privind răspunderea personală, verificarea surselor primare, protecția datelor și limitele de redactare. În acest articol adaptăm principiile, avertismentele și meniul de prompturi din ghidul britanic la legislația, procedura judiciară și ecosistemul legaltech din România, ca să folosești AI în cabinet cu disciplină profesională și fără riscuri inutile.

<div class="row justify-content-center my-4">
  <div class="col-md-8">
    <img src="../../assets/img/undraw_artificial-intelligence_43qa.png" alt="Ilustrație: utilizarea responsabilă a inteligenței artificiale în practica avocațială din România" class="img-fluid rounded shadow-sm" loading="lazy" decoding="async" />
  </div>
</div>

## 1. De ce contează ghidul UK Judiciary din 21 decembrie 2026 pentru practica din România

Îndrumarea emisă de judecătorul Barry Clarke, președintele Employment Tribunals (Anglia și Țara Galilor), intrată în vigoare pe 21 decembrie 2026, surprinde un fenomen care apare deja și în instanțele din România: părțile și uneori chiar practicienii depun cereri, întâmpinări și concluzii scrise redactate cu instrumente AI generative (ChatGPT, Claude, Copilot, Gemini) fără filtru critic.

Ghidul britanic identifică **trei disfuncționalități concrete** produse de utilizarea necontrolată a AI în litigii:

1. **Extinderea artificială a litigiului:** atunci când un utilizator întreabă un model AI ce pretenții poate formula, acesta tinde să genereze liste lungi de capete de cerere cu suport factual slab, complicând dosarul și crescând riscul de respingere sau cheltuieli de judecată.
2. **Erori juridice și efectul de validare (sycophancy):** modelele de limbaj pot inventa hotărâri judecătorești, pot cita articole abrogate sau inexistente, pot descrie greșit înscrisurile din dosar și au tendința de a confirma punctul de vedere al utilizatorului, supraestimând șansele de câștig.
3. **Acte de procedură excesiv de lungi și repetitive:** AI generează pagini întregi în câteva secunde, iar instanțele ajung să primească cereri voluminoase pe care chiar autorii lor nu le pot explica în ședință.

Îndrumarea britanică privește procedurile din fața Employment Tribunals din Anglia și Țara Galilor (inclusiv limitele de cuvinte și pagini din Anexa B) și nu are caracter obligatoriu în România. Totuși, **diagnosticul și soluția propusă sunt direct relevante pentru avocații, consilierii juridici și practicienii din România**: AI poate fi un instrument util de structurare și pregătire, însă responsabilitatea juridică, deontologică și procesuală rămâne integral umană.

## 2. Cadrul legal din România: secret profesional, GDPR și EU AI Act

În România nu există, la finalul anului 2026, un ghid obligatoriu unic al Consiliului Superior al Magistraturii privind redactarea cu AI a actelor de procedură de către părți. Asta nu înseamnă însă că utilizarea AI se desfășoară într-un vid legislativ. Patru seturi de norme se aplică direct activității tale:

- **Legea nr. 51/1995 pentru organizarea și exercitarea profesiei de avocat** (republicată) și **Statutul profesiei de avocat** (Hotărârea UNBR nr. 64/2011, cu modificările ulterioare): conform **art. 11 și art. 45 din Legea nr. 51/1995** și **art. 8-9 din Statut**, secretul profesional este de ordine publică, absolut și nelimitat în timp. Obligația acoperă orice aspect al cauzei încredințate și se extinde asupra colaboratorilor, stagiarilor și personalului auxiliar. Introducerea unor date identificabile din dosare într-un instrument AI public, fără garanții contractuale de confidențialitate și fără neantrenare pe datele introduse, intră în conflict direct cu această obligație.
- **Codul penal:** **art. 227** incriminează divulgarea fără drept a secretului profesional; **art. 273** sancționează mărturia mincinoasă; **art. 320-323** sancționează falsul în înscrisuri și uzul de fals, relevante în contextul interdicției absolute de a fabrica sau altera probe cu ajutorul AI.
- **Regulamentul (UE) 2016/679 (GDPR)** și **Legea nr. 190/2018**, sub supravegherea **ANSPDCP** (`dataprotection.ro`): datele clienților, ale părților adverse, ale martorilor și ale terților dintr-un dosar sunt date cu caracter personal (adesea inclusiv categorii speciale de date, precum cele privind sănătatea sau apartenența sindicală, ori date referitoare la condamnări penale și infracțiuni, reglementate separat de art. 10 GDPR). Transmiterea lor către un furnizor AI necesită un temei legal conform art. 6 GDPR și, pentru categoriile speciale, și o excepție conform art. 9 alin. (2), de exemplu necesitatea constatării, exercitării sau apărării unui drept în instanță. Pentru datele privind condamnările penale și infracțiunile se aplică art. 10 GDPR. Sunt necesare, de asemenea, informarea corectă a persoanelor, verificarea rolului furnizorului, un contract conform art. 28 GDPR atunci când furnizorul acționează ca persoană împuternicită, verificarea transferurilor în afara SEE (art. 44-46 GDPR) și măsuri tehnice de securitate.
- **Regulamentul (UE) 2024/1689 (EU AI Act):** intrat în vigoare la 1 august 2024, cu aplicare etapizată. Practicile interzise și obligația de alfabetizare în domeniul AI (*AI literacy*, art. 4) se aplică din **2 februarie 2025**; obligațiile pentru furnizorii de modele de uz general (GPAI) se aplică din **2 august 2025**; regulile generale și obligațiile de transparență (art. 50) se aplică din **2 august 2026**. Pentru sistemele AI cu risc ridicat din Anexa III (care includ sistemele destinate să asiste autoritățile judiciare în cercetarea și interpretarea faptelor și a legii, pct. 8), termenul de aplicare a fost decalat în 2026 prin pachetul legislativ **Digital Omnibus on AI** pentru **2 decembrie 2027**. Pentru detalii dedicate cabinetelor, consultă și [ghidul nostru despre EU AI Act pentru cabinete de avocați](../eu-ai-act-pentru-cabinete-de-avocati/).

## 3. Cele șase principii de lucru cu AI în dosare și proceduri judiciare

Îndrumarea UK Judiciary formulează șase principii aplicabile tuturor participanților la proces. Adaptate practicii din România, ele alcătuiesc un cod operațional clar pentru orice cabinet:

1. **Răspunderea personală:** ești răspunzător pentru fiecare frază, temei de drept, citat și calcul dintr-un act depus la instanță sau transmis clientului, indiferent dacă ai folosit sau nu AI. În cadrul unei societăți de avocați, avocatul coordonator răspunde și pentru supravegherea muncii avocaților stagiari și colaboratorilor.
2. **Înțelegerea integrală:** nu depune niciodată o cerere, o întâmpinare sau concluzii scrise pe care nu le-ai citit integral și pe care nu le poți susține oral, în cuvintele tale, la întrebările judecătorului.
3. **Verificarea din surse oficiale primare:** fiecare text de lege, dată calendaristică, citat și decizie de jurisprudență trebuie verificat de un om direct în sursa oficială. Nu este suficient să întrebi același instrument AI sau un alt model AI dacă o hotărâre există. Un rezumat produs de AI nu se citează niciodată ca text al legii sau al unei decizii.
4. **Acuratețea factuală și juridică:** instanța soluționează cauza pe baza situației de fapt probate și a normelor aplicabile, nu pe baza unor rezumate generative care pot transforma susținerile unilaterale în fapte certe.
5. **Autenticitatea probelor și a declarațiilor:** înscrisurile depuse la dosar trebuie să fie autentice, iar declarațiile martorilor sau răspunsurile la interogatoriu trebuie să reflecte exclusiv percepția și cuvintele acestora.
6. **Confidențialitatea și anonimizarea:** tratează orice informație introdusă într-un instrument AI public (variante gratuite sau conturi personale fără clauză contractuală de neantrenare) ca și cum ar fi făcută publică. Înlocuiește datele identificatoare înainte de introducere sau folosește medii enterprise/locale conforme.

## 4. Surse oficiale și unelte legaltech din România (verificate)

Un punct central al ghidului britanic este ancorarea oricărei interacțiuni cu AI în surse oficiale gratuite (precum `legislation.gov.uk`, Find Case Law și BAILII). În România, dispui de un set clar de platforme oficiale și de unelte legaltech dedicate pieței locale.

<div class="table-wrap">

| Categorie | Platformă / Unealtă | Rol principal în fluxul de lucru al cabinetului |
|---|---|---|
| **Legislație oficială (gratuit)** | **Portalul Legislativ** (`legislatie.just.ro`) | Verificarea textului oficial și consolidat al actelor normative publicate în Monitorul Oficial. |
| **Dosare în instanță (gratuit)** | **Portalul Instanțelor** (`portal.just.ro`) | Consultarea datelor publice despre dosare, termene de judecată, completuri și soluții pe scurt. |
| **Jurisprudență oficială (gratuit)** | **ReJust** (`rejust.ro`) | Portalul Consiliului Superior al Magistraturii cu hotărâri judecătorești anonimizate, utile pentru verificarea practicii judiciare. |
| **Documentare comercială** | **Sintact** (`sintact.ro`, Wolters Kluwer) | Legislație actualizată, jurisprudență, doctrină și funcționalități asistate de AI pentru documentare juridică. |
| **Documentare comercială** | **Lege5** (`lege5.ro`, Indaco Systems) | Legislație consolidată, corelații între acte normative, jurisprudență și alerte de modificare legislativă. |
| **Management dosare și termene** | **Portalul Avocatului** (`portalulavocatului.ro`) | Aplicație web și mobilă pentru gestionarea dosarelor, clienților, termenelor, calendarului, documentelor și actelor profesionale, cu monitorizare din Portal Just, ÎCCJ și CNSC. |
| **Monitorizare și operațiuni** | **CourtSight** (`courtsight.ro`) | Monitorizarea zilnică a dosarelor și termenelor din instanțele României, portofoliu de clienți, calendar, pontaj și facturare. |
| **Monitorizare și CRM juridic** | **Juridis** (`juridis.ro`), **MonitorDosare** (`monitordosare.ro`) | Juridis: gestionarea dosarelor și termenelor, calendar și integrare cu Google Calendar. MonitorDosare: monitorizarea dosarelor, organizarea termenelor în calendar, notificări și sincronizare cu Google Calendar și alte calendare. |
| **Ecosistem și cariere juridice** | **JurisJobs** (`jurisjobs.ro`) | Platformă românească dedicată recrutării și oportunităților profesionale din domeniul juridic. JurisJobs este un proiect SOLON. |

</div>

Pentru fluxuri detaliate de utilizare a platformelor oficiale și comerciale din România, poți consulta ghidurile noastre dedicate pentru [Portalul Instanțelor](../cum-sa-folosesti-portalul-instantelor-ca-avocat/), [ReJust](../cum-sa-folosesti-rejust-ca-avocat/), [Lexeto](../cum-sa-folosesti-lexeto-ca-avocat/) și [LegalIT](../cum-sa-folosesti-legalit-ro-ca-avocat/).

**Regulă de prudență obligatorie:** exact ca în avertismentul UK Judiciary (pct. 45 și pct. 60), *obligația de verificare primară se aplică tuturor instrumentelor cu AI, inclusiv platformelor comerciale cu abonament destinate juriștilor*. Chiar dacă un asistent specializat reduce rata de eroare față de un model general, el nu elimină verificarea articolului în `legislatie.just.ro` și a hotărârii în `rejust.ro`.

<div class="row justify-content-center my-4">
  <div class="col-md-8">
    <img src="../../assets/img/undraw_judge_hyqv.png" alt="Ilustrație: verificarea legislației și a jurisprudenței din surse oficiale înainte de depunerea în instanță" class="img-fluid rounded shadow-sm" loading="lazy" decoding="async" />
  </div>
</div>

## 5. Instrucțiunea permanentă (standing instruction) adaptată pentru dreptul român

Pagina UK Judiciary începe cu o **instrucțiune permanentă** în 20 de puncte pe care utilizatorul o copiază la începutul fiecărei conversații noi cu un instrument AI. Mai jos ai varianta adaptată pentru practica juridică din România. Copiaz-o la începutul sesiunii tale de lucru și ajustează textul dintre paranteze pătrate `[...]` la ramura de drept a speței:

```text
Următoarele reguli se aplică fiecărui răspuns din această conversație:

1. Sunt profesionist al dreptului în România (avocat / consilier juridic) și analizez o speță de [drept civil / dreptul muncii / contencios administrativ / drept comercial] guvernată exclusiv de dreptul român și de dreptul Uniunii Europene aplicabil în România.
2. Raportează-te exclusiv la legislația română în vigoare (de exemplu Codul civil, Codul de procedură civilă, Codul muncii, legile speciale relevante) verificabilă pe legislatie.just.ro. Nu aplica instituții din common law sau din alte jurisdicții.
3. Pentru jurisprudență, menționează doar decizii reale și verificabile (ÎCCJ - RIL / HP, CCR, CJUE, CEDO sau practică disponibilă pe rejust.ro).
4. Nu inventa legi, articole, decizii, citate, fapte sau date calendaristice. Dacă există practică neunitară sau opinii divergente, explică divergența. Dacă legea sau practica nu susține teza mea, spune-o clar.
5. Indică pentru fiecare temei juridic actul normativ exact, articolul și alineatul, precum și sursa oficială unde pot verifica textul (legislatie.just.ro, rejust.ro, portal.just.ro, curia.europa.eu, hudoc.echr.coe.int). Dacă nu poți accesa o pagină web, spune explicit acest lucru și nu îi reconstitui conținutul din memorie.
6. Scrie în limba română corectă, clară și precisă, cu diacritice. Evită calcurile lingvistice și formulările inutile.
7. Păstrează răspunsurile concise, cu excepția cazului în care cer explicit o dezvoltare.
8. Dacă ai dubii cu privire la o normă, o dată de intrare în vigoare sau o situație de fapt, spune-o explicit și cere clarificări.
9. Numerotează punctele din orice listă, pentru a ne putea referi ușor la ele.
10. Dacă nu am indicat datele calendaristice ale evenimentelor, cere-mi-le înainte de a analiza termenele de prescripție, decădere sau contestare. Legea aplicabilă poate diferi în funcție de data faptelor.
11. Obiectivitatea este prioritară. Nu încerca să îmi confirmi teza și nu presupune că o cerere sau o apărare este puternică doar din modul în care am descris-o. Nu folosi limbaj agresiv față de partea adversă.
12. Tratează toate faptele pe care ți le prezint drept susțineri care trebuie probate, nu drept fapte stabilite. Dacă faci o deducție logică, marcheaz-o explicit ca deducție.
13. Dacă lipsesc informații relevante pentru analiză, nu completa golurile prin presupuneri. Indică ce informații lipsesc și de ce contează juridic.
14. Nu face referire la discuțiile de mediere sau la ofertele confidențiale de tranzacție în niciun proiect de act destinat instanței.
```

## 6. Meniu de prompturi practice pentru activitatea în dosare

Pornind de la meniul de prompturi publicat de UK Judiciary, am adaptat opt șabloane concrete pentru fluxul zilnic al unui avocat din România. **Regulă prealabilă:** dacă folosești un instrument AI public, înlocuiește toate numele, CNP-urile, denumirile de firme și adresele cu etichete (`[Client A]`, `[Pârât B]`, `[Societatea X]`) și elimină orice alt detaliu care ar permite identificarea persoanelor sau a cauzei. Înlocuirea numelor cu etichete este, de regulă, doar pseudonimizare: datele rămân date cu caracter personal cât timp persoanele pot fi identificate, iar informațiile despre cauză rămân protejate de secretul profesional. Nu introduce într-un instrument AI public documente confidențiale, chiar dacă ai eliminat numele.

### 6.1. Clarificarea unei instituții juridice și a condițiilor de probă

```text
În cel mult 300 de cuvinte, explică ce presupune [de exemplu: rezoluțiunea unilaterală / concedierea pentru necorespundere profesională / anularea unui act administrativ] în dreptul român. Indică:
1. Condițiile cumulative pe care trebuie să le dovedească reclamantul.
2. Cele mai frecvente motive de respingere în practică.
3. Actele normative și articolele exacte pe care să le verific pe legislatie.just.ro.
```

### 6.2. Restrângerea capetelor de cerere (evitarea umflării acțiunii)

```text
Mai jos ai rezumatul anonimizat al situației de fapt: [descriere fapte, cu etichete].
Nu enumera toate acțiunile teoretic posibile. Propune cel mult [3] capete de cerere susținute direct de faptele prezentate, ordonate de la cel mai solid la cel mai slab. Pentru fiecare indică:
1. Temeiul de drept de verificat pe legislatie.just.ro.
2. Faptele exacte de dovedit și mijloacele de probă necesare.
3. Eventualele excepții de procedură sau de fond (prescripție, decădere, lipsă de interes, procedură prealabilă).
Apoi enumeră separat pretențiile pe care le-ai analizat și le-ai exclus, explicând pe scurt de ce.
```

### 6.3. Testarea vulnerabilităților („avocatul părții adverse”)

```text
Acționează ca avocatul părții adverse. Folosind exclusiv situația de fapt anonimizată de mai jos, identifică cele mai solide 3 apărări (excepții și apărări de fond) pe care partea adversă le va invoca probabil împotriva pretenției noastre. Indică exact ce fapte va contesta și ce probe ne lipsesc în prezent. Fii direct și critic, fără formulări încurajatoare.
[Situația de fapt anonimizată]
```

### 6.4. Întrebări de clarificare înainte de redactare

Adaugă această instrucțiune la finalul oricărei cereri de structurare a unui draft:

```text
Înainte de a redacta orice text, adresează-mi o listă numerotată de întrebări despre golurile, neconcordanțele sau punctele neclare din datele furnizate. Așteaptă răspunsurile mele înainte de a continua.
```

### 6.5. Structurarea situației de fapt pentru cerere (art. 194 C. proc. civ.) sau întâmpinare (art. 205 C. proc. civ.)

```text
Folosind exclusiv informațiile pe care ți le-am dat, structurează secțiunea „Situația de fapt" pentru o [cerere de chemare în judecată / întâmpinare] în fața unei instanțe din România, în ordine cronologică și paragrafe scurte numerotate, în cel mult [1.000] de cuvinte.
- Pentru o întâmpinare, grupează susținerile reclamantului în: (1) fapte recunoscute, (2) fapte contestate și (3) fapte despre care nu avem date.
- Nu adăuga fapte noi și nu include nimic din discuțiile de mediere sau din negocierile amiabile confidențiale.
- Marchează cu [DE VERIFICAT] orice pasaj unde data sau documentul justificativ lipsește.
```

### 6.6. Cronologia dosarului și rezumatul unei hotărâri publice

```text
Folosind exclusiv materialul anonimizat de mai jos, construiește o cronologie sub formă de tabel cu 3 coloane: (1) Data, (2) Evenimentul în 1-2 propoziții, (3) Înscrisul și pagina din dosar. Nu ghici datele lipsă; notează „dată neprecizată". La final, enumeră golurile și contradicțiile observate.
```

Pentru o hotărâre publică din `rejust.ro` sau de pe website-ul ÎCCJ/CCR:

```text
Rezumă hotărârea publică de mai jos în cel mult 200 de cuvinte. Apoi citează cuvânt cu cuvânt cele 3 pasaje esențiale pentru [problema juridică], indicând pagina sau paragraful exact, astfel încât să le pot verifica direct în textul original. Nu adăuga informații din afara documentului.
```

### 6.7. Scurtarea unui draft (eliminarea repetițiilor)

```text
Analizează draftul anonimizat de [cerere / întâmpinare / concluzii scrise] de mai jos. Identifică pasajele repetitive, irelevante pentru obiectul cauzei sau nesusținute de situația de fapt furnizată. Propune o variantă condensată de cel mult [număr] cuvinte, fără a pierde argumentele esențiale și fără a adăuga susțineri noi.
```

### 6.8. Testul de claritate înainte de depunere

```text
Mai jos este un proiect anonimizat de [cerere / note scrise] pe care intenționez să îl depun la instanță. În cel mult 200 de cuvinte, explică simplu ce solicităm instanței și pe ce temei. Apoi enumeră cele 3 întrebări pe care completul de judecată este cel mai probabil să mi le adreseze în ședință cu privire la acest act.
```

Dacă vrei să aprofundezi modul în care construiești instrucțiuni structurate pentru modelele de limbaj, vezi și [ghidul de prompt engineering juridic pentru avocați](../prompt-engineering-juridic-pentru-avocati/).

## 7. Limite stricte: probe, martori, expertize și traduceri

Ghidul UK Judiciary trasează câteva linii roșii. Mai jos sunt recomandările adaptate pentru România, împreună cu regulile românești aplicabile:

- **Proba testimonială și interogatoriul:** în procedura civilă și penală din România, martorul depune mărturie nemijlocit în fața instanței, sub jurământ, iar declarația mincinoasă constituie infracțiune (art. 273 C. pen.). Nu folosi AI pentru a fabrica declarații extrajudiciare, pentru a „îmbunătăți” formularea unei mărturii sau pentru a pregăti martorii cu liste de întrebări și răspunsuri prefabricate (*coaching*).
- **Integritatea probelor:** nu folosi AI pentru a fabrica sau altera înscrisuri, capturi de ecran, înregistrări audio ori imagini pe care le prezinți ca probe în dosar. Redactarea unei cronologii sau a unui material explicativ, ori ascunderea datelor personale în scopul protecției acestora, nu trebuie să modifice conținutul probelor originale. În funcție de împrejurări, fabricarea sau alterarea probelor poate duce la înlăturarea probei, la obligarea de a prezenta originalul, la sesizarea organelor de urmărire penală (art. 320-323 C. pen., dacă sunt îndeplinite condițiile acestor infracțiuni) și la răspundere disciplinară.
- **Traduceri:** instrumentele AI de traducere pot fi utile intern pentru orientare rapidă pe volume mari de acte, dar nu înlocuiesc traducerea oficială. Conform **art. 150 alin. (4) C. proc. civ.**, înscrisurile redactate într-o limbă străină se depun în copie certificată, însoțite de traducerea legalizată efectuată de un traducător autorizat. Dacă nu există un traducător autorizat pentru limba respectivă, se pot folosi traduceri realizate de persoane de încredere care cunosc acea limbă, în condițiile legii speciale.
- **Expertize tehnice și contabile:** dacă un expert judiciar sau extrajudiciar folosește instrumente AI în calcule, clasificare de documente sau redactare, metoda trebuie indicată transparent, astfel încât instanța și părțile să poată verifica raționamentul și acuratețea concluziilor.

<div class="row justify-content-center my-4">
  <div class="col-md-8">
    <img src="../../assets/img/undraw_security-on_btwg.png" alt="Ilustrație: confidențialitatea datelor clienților, anonimizarea și securitatea fluxurilor AI în cabinet" class="img-fluid rounded shadow-sm" loading="lazy" decoding="async" />
  </div>
</div>

## 8. Confidențialitatea, anonimizarea și negocierile de soluționare amiabilă

Protecția datelor și a secretului profesional este zona în care apar cele mai grave breșe atunci când AI este adoptat ad-hoc în cabinet. Aplică următoarele reguli de lucru:

1. **Ce nu intră niciodată într-un instrument AI public:** datele de identificare ale clienților și părților adverse (nume, CNP, CUI, adrese, conturi bancare), înscrisurile comunicate de partea adversă din dosar (care nu sunt publice), documentele medicale sau din cauze cu minori, precum și actele din ședințe nepublice.
2. **Atenție la „anonimizarea” superficială a PDF-urilor:** acoperirea numelor cu un dreptunghi negru într-un editor PDF fără ștergerea stratului de text (redaction real) lasă textul original lizibil pentru orice sistem AI care parsează fișierul. Folosește întotdeauna înlocuirea efectivă a textului cu etichete (`[Reclamant A]`, `[Pârât B]`) sau lucrează într-un [asistent AI local și privat](../asistent-ai-local-privat-pentru-avocati/) ori pe planuri enterprise cu acord de prelucrare a datelor și angajament contractual de a nu antrena modelele pe datele introduse. Verifică și în aceste cazuri măsurile de securitate, durata de păstrare, persoanele subîmputernicite de furnizor și eventualele transferuri în afara SEE: nici un plan enterprise, nici un instrument local nu garantează singur conformitatea.
3. **Medierea și negocierile amiabile:** conform **art. 53 din Legea nr. 192/2006** privind medierea, procedura de mediere este confidențială, iar informațiile obținute în cadrul ei nu pot fi folosite ca probe fără acordul părților. În mod similar, corespondența profesională confidențială dintre avocați este protejată de regulile deontologice ale UNBR. Un model AI nu va filtra automat aceste informații dacă îi încarci corespondența; separă-le tu înainte de orice analiză.

## 9. Înregistrarea ședințelor de judecată și dispozitivele AI de transcriere

Una dintre cele mai utile avertizări din ghidul UK Judiciary din decembrie 2026 vizează noul val de dispozitive hardware și aplicații software de transcriere automată: reportofoane AI purtabile, aplicații de dictare pe telefon sau smartwatch, ochelari inteligenți și asistenți AI care se conectează automat la apelurile video pentru a genera minute.

În România, regula este limpede:
- **Înregistrarea ședințelor de judecată se face oficial de către instanță**, în condițiile **art. 231 din Codul de procedură civilă**.
- **Părțile, avocații și publicul nu au voie să înregistreze audio sau video ședința de judecată** fără încuviințarea prealabilă a instanței, în temeiul regulilor privind poliția ședinței (**art. 217 C. proc. civ.**) și al **art. 117 alin. (1) din Regulamentul de ordine interioară al instanțelor judecătorești** (aprobat prin Hotărârea Secției pentru judecători a CSM nr. 3243/2022).
- Pornirea unui dispozitiv AI de transcriere sau conectarea unui bot de notițe la o ședință de judecată desfășurată prin videoconferință echivalează cu o înregistrare neautorizată și implică, de regulă, transmiterea vocii participanților către servere terțe (adesea din afara UE/SEE).

Păstrează metoda sigură și conformă: **notițele luate manual (pe hârtie sau tastate)** și, acolo unde ai nevoie de consemnarea exactă a unei susțineri, solicită consemnarea în încheierea de ședință sau, în condițiile legii, accesul la înregistrarea oficială a instanței.

## 10. Răspunderea avocatului, supravegherea echipei și consecințele utilizării greșite

În sistemul juridic român, folosirea neglijentă a inteligenței artificiale nu este o simplă „eroare tehnică”, ci poate declanșa patru categorii distincte de consecințe:

1. **Consecințe procesuale:** încălcarea obligației de bună-credință în exercitarea drepturilor procesuale (**art. 12 C. proc. civ.**), regularizarea sau anularea cererii neconforme (**art. 200 C. proc. civ.**), respingerea pretențiilor nesusținute de probe, obligarea la cheltuieli de judecată și aplicarea **amenzii judiciare** (**art. 187-188 C. proc. civ.**) pentru introducerea cu rea-credință a unor cereri vădit netemeinice ori pentru tergiversarea judecății.
2. **Consecințe deontologice și disciplinare:** citarea în fața instanței a unor hotărâri inventate de AI, prezentarea de texte de lege inexistente sau divulgarea secretului profesional prin instrumente AI neconforme pot atrage sesizarea baroului și răspunderea disciplinară prevăzută de Legea nr. 51/1995 și Statutul profesiei de avocat.
3. **Răspunderea față de client și de autoritatea de protecție a datelor:** pierderea unui termen de prescripție pe baza unui calcul greșit oferit de AI sau expunerea datelor clientului generează răspundere civilă profesională și potențiale investigații ANSPDCP.
4. **Răspunderea de supraveghere în cabinet:** dacă lucrezi cu avocați stagiari, colaboratori sau personal administrativ, stabilește o **politică internă scrisă de utilizare AI** care să precizeze instrumentele aprobate, regula de anonimizare și obligația de verificare „4 ochi” pentru orice citat legislativ sau jurisprudențial.

## 11. Lista de verificare înainte de a depune orice document redactat cu ajutorul AI

Inspirată din Anexa C a Îndrumării UK Judiciary, folosește această listă de 10 verificări înainte de a depune la instanță sau de a trimite părții adverse orice act la care ai folosit un instrument AI. Răspunsul la fiecare punct trebuie să fie **DA**:

1. Am citit integral documentul și pot susține fiecare paragraf oral, în propriile cuvinte, în fața instanței?
2. Este fiecare fapt afirmat conform cu instrucțiunile clientului și susținut de probele pe care le putem administra?
3. Am verificat fiecare citat, dată, sumă, calcul și trimitere la înscrisuri direct față de documentele originale?
4. Am verificat personal, în `legislatie.just.ro` și în `rejust.ro` (sau pe website-ul ÎCCJ/CCR/CJUE/CEDO), fiecare articol de lege și fiecare hotărâre citată, confirmând că sunt reale, în vigoare și susțin exact teza invocată?
5. Conține actul exclusiv capetele de cerere și apărările relevante, fără pretenții umflate artificial de AI?
6. Este documentul concis, bine structurat și lipsit de paragrafe repetitive?
7. Am eliminat orice referire neautorizată la procedura de mediere sau la corespondența confidențială de negociere?
8. Am păstrat datele confidențiale și înscrisurile nepublice ale părții adverse în afara instrumentelor AI publice?
9. Dacă am folosit etichete (`[Client A]`, `[Pârât B]`), am înlocuit toate etichetele cu datele reale exacte și am verificat că nu a rămas nicio paranteză pătrată în textul final?
10. Dacă actul folosește o traducere sau un raport tehnic, respectă cerințele procedurale (copie certificată a înscrisului și traducere legalizată conform art. 150 alin. (4) C. proc. civ., metodologie verificabilă)?

## 12. Concluzie

Îndrumarea publicată pe 21 decembrie 2026 de sistemul judiciar din Anglia și Țara Galilor arată direcția matură spre care se îndreaptă întreaga profesie juridică: inteligența artificială nu este interzisă, dar nici nu exonerează pe nimeni de rigoare. Aplicată cu o instrucțiune permanentă clară, cu surse primare din România (`legislatie.just.ro`, `portal.just.ro`, `rejust.ro`), cu anonimizare strictă și cu verificare umană integrală, AI te ajută să pregătești cronologii, să testezi vulnerabilitățile unui dosar și să reduci textele repetitive.

Limitarea onestă pe care trebuie să o ai mereu în vedere este că un model AI nu înțelege răspunderea ta deontologică și nu verifică singur dacă un text de lege a fost modificat ieri sau dacă o hotărâre chiar există: fără reguli interne clare în cabinet, timpul economisit la redactare se pierde rapid prin riscuri procesuale și de confidențialitate.

Dacă dorești să implementezi fluxuri digitale sigure, proceduri de lucru cu AI și o prezență online profesionistă pe website-ul cabinetului tău, echipa **SOLON** oferă consultanță de digitalizare adaptată specificului practicii tale juridice.

---

*Sursă: acest articol este o adaptare realizată de SOLON după pagina „Artificial Intelligence" (21 decembrie 2026) și documentul „Presidential Guidance: The use of artificial intelligence in proceedings before the Employment Tribunals (England and Wales)", publicate de Courts and Tribunals Judiciary. Conține informații din sectorul public protejate de Crown copyright, utilizate în temeiul [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Adaptarea nu este aprobată de Courts and Tribunals Judiciary și nu reprezintă consultanță juridică; articolul oferă informații generale.*
