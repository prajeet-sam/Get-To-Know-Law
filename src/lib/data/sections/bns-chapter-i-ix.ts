export interface SectionData {
  id: string;
  act_id: string;
  section_number: string;
  title: string;
  official_text: string;
  simplified_explanation: string;
  punishment: string | null;
  status: "active" | "repealed" | "amended";
  keywords: string[];
  aliases: string[];
}

export const bnsSectionsPart1: SectionData[] = [
  // ============================================================
  // CHAPTER I — PRELIMINARY (Sections 1–3)
  // ============================================================
  {
    id: "bns-1",
    act_id: "act-bns",
    section_number: "1",
    title: "Short title, commencement and application",
    official_text:
      "(1) This Act may be called the Bharatiya Nyaya Sanhita, 2023. (2) It shall come into force on such date as the Central Government may, by notification in the Official Gazette, appoint. (3) It shall apply to the whole of India, except the State of Jammu and Kashmir, and to every citizen of India, without exception, wherever he may be.",
    simplified_explanation:
      "This section gives the law its name — Bharatiya Nyaya Sanhita, 2023 — specifies when it comes into force, and states that it applies to all of India and to every Indian citizen regardless of where they are.",
    punishment: null,
    status: "active",
    keywords: ["short title", "commencement", "application", "BNS", "extent"],
    aliases: ["Title and extent"],
  },
  {
    id: "bns-2",
    act_id: "act-bns",
    section_number: "2",
    title: "Definitions",
    official_text:
      "In this Sanhita, unless the context otherwise requires— (a) 'Act' includes a series of acts; (b) 'Counterfeit' means to forge or imitate something without legal authority; (c) 'Court of Justice' means the judge or judges constituting a civil court; (d) 'Death' means death of a human being; (e) 'Document' means any matter expressed or described upon any substance; (f) 'Gender'—the pronoun 'he' and its derivatives are used of any person, whether male or female; (g) 'Good faith' means nothing is said to be done or believed in good faith which is done or believed carelessly; (h) 'Government' or 'Government of India' means the Central Government; (i) 'Harbour' includes supplying a person with shelter, food, drink, money, clothes, ammunition, or any other thing; (j) 'Illegal'—everything is illegal which is an offence or which, if continued, would be an offence; (k) 'India' means the territories of India; (l) 'Judge' means the person officially designated as judge; (m) 'Life' means the life of a human being; (n) 'Man' means a male human being of any age; (o) 'Month' and 'year' mean calendar month and year; (p) 'Movable property' means property of every description except land; (q) 'Number'—singular includes plural and vice versa; (r) 'Oath' includes affirmation; (s) 'Offence' means any act or omission made punishable by law; (t) 'Omission' includes any illegal omission; (u) 'Person' includes any company or association; (v) 'Public' includes any class of the public or any community; (w) 'Public servant' means any officer falling under clauses (a) to (v) of section 21 of the Indian Penal Code as adapted; (x) 'Reason to believe' means a person has reason to believe where he believes something exists; (y) 'Special law' means a law applicable to a particular subject; (z) 'Valuable security' means a document which creates or transfers a legal right; (za) 'Voluntarily' means an act is done voluntarily when it is caused by that person; (zb) 'Woman' means a female human being of any age; (zc) 'Writing' includes printing; (zd) 'Wrongful gain' and 'wrongful loss' as defined.",
    simplified_explanation:
      "This is the main definitions section. It defines key terms used throughout the BNS, including 'act', 'counterfeit', 'court of justice', 'document', 'good faith', 'government', 'harbour', 'illegal', 'judge', 'movable property', 'offence', 'person', 'public servant', 'voluntarily', and many others.",
    punishment: null,
    status: "active",
    keywords: ["definitions", "interpretation", "terms", "meaning", "construction"],
    aliases: ["Definitions and expressions"],
  },
  {
    id: "bns-3",
    act_id: "act-bns",
    section_number: "3",
    title: "General explanations and expressions",
    official_text:
      "(1) Wherever the word 'Government' occurs it shall mean the Central Government or the State Government as the context requires. (2) Wherever the expression 'reason to believe' is used, a person is said to have reason to believe where he believes something to exist and has adequate cause to believe it. (3) Nothing which is not defined in this Sanhita and is not defined in any law for the time being in force shall be deemed an offence. (4) Every definition, explanation and illustration in this Sanhita is illustrative and not exhaustive. (5) When any thing is offence under two or more enactments, the offender may be prosecuted under either. (6) Words importing the singular number include the plural number, and vice versa.",
    simplified_explanation:
      "This section provides general rules of interpretation: government references, meaning of 'reason to believe', that nothing is an offence unless defined, that definitions are illustrative not exhaustive, and rules about singular/plural usage.",
    punishment: null,
    status: "active",
    keywords: ["interpretation", "general explanations", "expressions", "construction", "context"],
    aliases: ["General explanations and expressions", "Interpretation clause"],
  },

  // ============================================================
  // CHAPTER II — OF PUNISHMENTS (Sections 4–13)
  // ============================================================
  {
    id: "bns-4",
    act_id: "act-bns",
    section_number: "4",
    title: "Punishments",
    official_text:
      "The punishments to which offenders are liable under the provisions of this Sanhita are— (a) Death; (b) Imprisonment for life; (c) Imprisonment, which is of two descriptions, namely: (i) Rigorous, that is, with hard labour; (ii) Simple; (d) Forfeiture of property; (e) Fine; (f) Community service as a form of punishment.",
    simplified_explanation:
      "Lists all types of punishments the BNS recognises: death, life imprisonment, rigorous or simple imprisonment, forfeiture of property, fine, and community service.",
    punishment: null,
    status: "active",
    keywords: ["punishment", "death", "life imprisonment", "fine", "community service", "rigorous"],
    aliases: ["Types of punishments", "Kinds of punishment"],
  },
  {
    id: "bns-5",
    act_id: "act-bns",
    section_number: "5",
    title: "Commutation of sentence",
    official_text:
      "(1) The appropriate Government may, without the consent of the person sentenced, commute any punishment under this Sanhita for any other punishment provided for the same offence. (2) The appropriate Government may commute death sentences to imprisonment for life, and life imprisonment to imprisonment not exceeding fourteen years.",
    simplified_explanation:
      "The government can change (commute) one type of punishment into another without the convict's consent—for example, commuting a death sentence to life imprisonment.",
    punishment: null,
    status: "active",
    keywords: ["commutation", "sentence", "government", "death penalty", "life imprisonment"],
    aliases: ["Commutation of sentence of death or imprisonment for life"],
  },
  {
    id: "bns-6",
    act_id: "act-bns",
    section_number: "6",
    title: "Fractions of terms of punishment",
    official_text:
      "In every case in which imprisonment for a term is awarded, the fraction of a term of punishment which the offender cannot suffer shall not be taken into account while reckoning any fraction of a term of punishment.",
    simplified_explanation:
      "When calculating fractions of punishment terms (e.g., for remission), the part the offender cannot serve is not counted.",
    punishment: null,
    status: "active",
    keywords: ["fractions", "terms", "imprisonment", "calculation", "remission"],
    aliases: ["Fractions of terms of punishment"],
  },
  {
    id: "bns-7",
    act_id: "act-bns",
    section_number: "7",
    title: "Sentence may be rigorous or simple",
    official_text:
      "In every case in which a sentence of imprisonment is passed, the Court shall, in its discretion, direct whether the imprisonment shall be rigorous or simple, or, in any case in which imprisonment is awarded for a term exceeding three months, whether the whole or any portion of the term shall be rigorous and whether the whole or any portion of the term shall be simple.",
    simplified_explanation:
      "The court decides whether a prison sentence is rigorous (with hard labour) or simple. For sentences over three months, it can also split the term between both types.",
    punishment: null,
    status: "active",
    keywords: ["rigorous", "simple", "imprisonment", "sentence", "court discretion"],
    aliases: ["Rigorous or simple imprisonment"],
  },
  {
    id: "bns-8",
    act_id: "act-bns",
    section_number: "8",
    title: "Amount of fine, liability in default of payment of fine",
    official_text:
      "(1) The Court may sentence the offender to a fine, the amount of which shall be determined in the judgment. (2) The Court may direct that in default of payment of fine, the offender shall suffer imprisonment for a term not exceeding the maximum term provided for the offence. (3) The imprisonment shall be in addition to any other imprisonment to which the offender may be sentenced.",
    simplified_explanation:
      "The court sets the fine amount. If the offender fails to pay, they can be sent to jail for an additional term specified by the court, which is on top of any other sentence.",
    punishment: null,
    status: "active",
    keywords: ["fine", "default", "payment", "imprisonment", "court", "amount"],
    aliases: ["Amount of fine", "Default of fine payment"],
  },
  {
    id: "bns-9",
    act_id: "act-bns",
    section_number: "9",
    title: "Limit of punishment of offence made up of several offences",
    official_text:
      "Where anything which is an offence is made up of parts, any of which parts is itself an offence, the offender shall not be punished with a more severe punishment than he would have been liable if he had been convicted of the offence which the parts constitute.",
    simplified_explanation:
      "If an offence is composed of several smaller offences, the offender cannot be punished more heavily than the maximum punishment for the most serious of those constituent offences.",
    punishment: null,
    status: "active",
    keywords: ["limit", "punishment", "compound offence", "parts", "constituent offences"],
    aliases: ["Limit of punishment"],
  },
  {
    id: "bns-10",
    act_id: "act-bns",
    section_number: "10",
    title: "Punishment of person guilty of one of several offences",
    official_text:
      "Where a person is charged with an offence consisting of several particulars, and the Court is of opinion that he has committed one offence or another but is doubtful which, the Court may convict him of any offence, and the punishment shall not be greater than that of the offence which the Court finds him guilty.",
    simplified_explanation:
      "When the court believes an accused committed one of several possible offences but cannot determine which one, it may convict for any one of them, provided the punishment does not exceed that for the offence found.",
    punishment: null,
    status: "active",
    keywords: ["several offences", "doubt", "conviction", "lesser offence", "uncertainty"],
    aliases: ["Punishment when offence doubtful"],
  },
  {
    id: "bns-11",
    act_id: "act-bns",
    section_number: "11",
    title: "Solitary confinement",
    official_text:
      "Whenever a person is convicted of an offence and the Court awards a sentence of imprisonment, the Court may, in its discretion, direct that the offender shall be kept in solitary confinement for such portion of the imprisonment as the Court thinks fit, not exceeding three months.",
    simplified_explanation:
      "A court may order solitary confinement as part of a prison sentence, for up to three months, at the court's discretion.",
    punishment: null,
    status: "active",
    keywords: ["solitary confinement", "imprisonment", "court discretion", "punishment"],
    aliases: ["Solitary confinement provision"],
  },
  {
    id: "bns-12",
    act_id: "act-bns",
    section_number: "12",
    title: "Limit of solitary confinement",
    official_text:
      "(1) In no case shall solitary confinement exceed three months at a time. (2) Solitary confinement shall not be awarded unless the Court certifies that the offence is of such a nature as to warrant the same. (3) The offender shall be fed and treated in the manner prescribed.",
    simplified_explanation:
      "Sets strict limits on solitary confinement: it must not exceed three months at a time, can only be imposed when the court specifically certifies the offence warrants it, and the prisoner must be properly fed and treated.",
    punishment: null,
    status: "active",
    keywords: ["limit", "solitary confinement", "three months", "certification"],
    aliases: ["Limit of solitary confinement"],
  },
  {
    id: "bns-13",
    act_id: "act-bns",
    section_number: "13",
    title: "Enhanced punishment for certain offences after previous conviction",
    official_text:
      "Whoever, having been convicted of an offence punishable under this Sanhita with imprisonment of either description for a term of three years or upwards, commits an offence punishable under this Sanhita with imprisonment for life or imprisonment for a term of three years or upwards, shall be liable to receive a sentence of rigorous imprisonment for a term which may extend to the full period of imprisonment provided for the offence.",
    simplified_explanation:
      "If someone previously convicted of a serious offence (3+ years imprisonment) commits another serious offence, they can be given the maximum sentence for the new offence.",
    punishment: "Rigorous imprisonment up to the full term prescribed for the offence",
    status: "active",
    keywords: ["enhanced punishment", "previous conviction", "recidivist", "repeat offender"],
    aliases: ["Enhanced punishment after previous conviction"],
  },

  // ============================================================
  // CHAPTER III — GENERAL EXCEPTIONS (Sections 14–44)
  // ============================================================
  {
    id: "bns-14",
    act_id: "act-bns",
    section_number: "14",
    title: "Act done by a person bound by law",
    official_text:
      "Nothing is an offence which is done by a person who is, or who by mistake of fact and not by mistake of law in good faith believes himself to be, bound by law to do it.",
    simplified_explanation:
      "If a person is legally compelled to do something—or honestly believes through a factual mistake (not a legal mistake) that they are compelled—the act is not a crime.",
    punishment: null,
    status: "active",
    keywords: ["bound by law", "legal duty", "mistake of fact", "good faith", "justification"],
    aliases: ["Act done under legal compulsion"],
  },
  {
    id: "bns-15",
    act_id: "act-bns",
    section_number: "15",
    title: "Act of Judge when acting judicially",
    official_text:
      "Nothing is an offence which is done by a Judge when acting judicially in the exercise of any power which is, or which in good faith he believes to be, vested in him by law.",
    simplified_explanation:
      "A judge acting in good faith within the scope of judicial powers believed to be vested in them by law commits no offence.",
    punishment: null,
    status: "active",
    keywords: ["judge", "judicial act", "good faith", "judicial power", "immunity"],
    aliases: ["Judicial immunity"],
  },
  {
    id: "bns-16",
    act_id: "act-bns",
    section_number: "16",
    title: "Act done pursuant to judgment or order of Court",
    official_text:
      "Nothing is an offence which is done by any person who is bound by any judgment or order of a Court of Justice, or who, in good faith, believes himself to be so bound, in obedience to such judgment or order.",
    simplified_explanation:
      "Acting in good faith in compliance with a court order or judgment is not an offence.",
    punishment: null,
    status: "active",
    keywords: ["court order", "judgment", "obedience", "good faith", "compliance"],
    aliases: ["Compliance with court order"],
  },
  {
    id: "bns-17",
    act_id: "act-bns",
    section_number: "17",
    title: "Act done by a person justified by law",
    official_text:
      "Nothing is an offence which is done by a person who is, or who by mistake of fact and not by mistake of law in good faith believes himself to be, justified by law in doing it.",
    simplified_explanation:
      "If a person is legally justified in doing something—or honestly believes (due to a factual mistake, not a legal one) that they are—the act is not an offence.",
    punishment: null,
    status: "active",
    keywords: ["justification", "lawful authority", "mistake of fact", "good faith"],
    aliases: ["Act done under lawful justification"],
  },
  {
    id: "bns-18",
    act_id: "act-bns",
    section_number: "18",
    title: "Accident in doing a lawful act",
    official_text:
      "Nothing is an offence which is done by accident or misfortune, and without any criminal intention or knowledge, in the doing of a lawful act in a lawful manner by lawful means and with proper care and caution.",
    simplified_explanation:
      "If someone accidentally causes harm while doing something lawful, carefully and without any criminal intent or knowledge, it is not an offence.",
    punishment: null,
    status: "active",
    keywords: ["accident", "misfortune", "lawful act", "no criminal intent", "due care"],
    aliases: ["Accident", "Misfortune"],
  },
  {
    id: "bns-19",
    act_id: "act-bns",
    section_number: "19",
    title: "Act likely to cause harm but done without criminal intent, to prevent other harm",
    official_text:
      "Nothing is an offence merely by reason of its being done with the knowledge that it is likely to cause harm, if it has been done without any criminal intention to cause harm, and in good faith for the purpose of preventing or avoiding other harm to person or property.",
    simplified_explanation:
      "Causing some harm is not an offence if done without criminal intent, in good faith, to prevent greater harm to people or property.",
    punishment: null,
    status: "active",
    keywords: ["necessity", "prevention of harm", "good faith", "criminal intent", "lesser evil"],
    aliases: ["Necessity", "Lesser harm doctrine"],
  },
  {
    id: "bns-20",
    act_id: "act-bns",
    section_number: "20",
    title: "Act of a child under seven years of age",
    official_text:
      "Nothing is an offence which is done by a child under seven years of age.",
    simplified_explanation:
      "A child under seven years old cannot commit any offence under the law.",
    punishment: null,
    status: "active",
    keywords: ["child", "under seven", "infancy", "doli incapax", "immunity"],
    aliases: ["Doli incapax", "Child under seven"],
  },
  {
    id: "bns-21",
    act_id: "act-bns",
    section_number: "21",
    title: "Act of a child above seven and under twelve of immature understanding",
    official_text:
      "Nothing is an offence which is done by a child above seven years of age and under twelve years of age who has not attained sufficient maturity of understanding to judge of the nature and consequences of his conduct on that occasion.",
    simplified_explanation:
      "A child between seven and twelve years old is not criminally liable unless the child had enough maturity to understand the nature and consequences of their conduct.",
    punishment: null,
    status: "active",
    keywords: ["child", "immature understanding", "seven to twelve", "maturity", "doli incapax"],
    aliases: ["Child of immature understanding"],
  },
  {
    id: "bns-22",
    act_id: "act-bns",
    section_number: "22",
    title: "Act of a person of unsound mind",
    official_text:
      "Nothing is an offence which is done by a person who, at the time of doing it, by reason of unsoundness of mind, is incapable of knowing the nature of the act, or that what he is doing is either wrong or contrary to law.",
    simplified_explanation:
      "A person who, due to mental illness or unsoundness of mind, cannot understand what they are doing or that it is wrong, commits no offence.",
    punishment: null,
    status: "active",
    keywords: ["unsound mind", "mental illness", "incapacity", "insanity defence", "criminal liability"],
    aliases: ["Mental illness defence", "Unsoundness of mind"],
  },
  {
    id: "bns-23",
    act_id: "act-bns",
    section_number: "23",
    title: "Act of a person incapable of judgment by reason of intoxication caused against his will",
    official_text:
      "Nothing is an offence which is done by a person who, at the time of doing it, is, by reason of intoxication, incapable of knowing the nature of the act, or that what he is doing is either wrong or contrary to law, provided the intoxication was caused against his will or without his knowledge.",
    simplified_explanation:
      "If a person is so intoxicated that they cannot understand what they are doing, and the intoxication was forced upon them or they did not know they were consuming intoxicants, they are not liable.",
    punishment: null,
    status: "active",
    keywords: ["intoxication", "involuntary", "incapacity", "defence", "against will"],
    aliases: ["Involuntary intoxication defence"],
  },
  {
    id: "bns-24",
    act_id: "act-bns",
    section_number: "24",
    title: "Offence requiring particular intent committed by intoxicated person",
    official_text:
      "Nothing in section 23 exempts an offender from liability to any punishment to which he would have been liable if he had not been intoxicated, for any offence which requires a particular intent or knowledge which he was incapable of forming by reason of intoxication voluntarily induced.",
    simplified_explanation:
      "Voluntary intoxication is no defence if the offence requires specific intent or knowledge that the person could have formed but for their self-induced intoxication.",
    punishment: null,
    status: "active",
    keywords: ["voluntary intoxication", "specific intent", "knowledge", "liability", "defence"],
    aliases: ["Voluntary intoxication liability"],
  },
  {
    id: "bns-25",
    act_id: "act-bns",
    section_number: "25",
    title: "Act not intended to cause death or grievous hurt, done by consent",
    official_text:
      "Nothing is an offence which is done by a person who, in good faith and without any criminal intention to cause harm, and for the purpose of preventing or avoiding other harm to person or property, does any act not intended and not known to be likely to cause death or grievous hurt, done by consent, either express or implied, of the person in danger.",
    simplified_explanation:
      "An act done with consent, in good faith, without intending to cause death or grievous hurt, to prevent other harm, is not an offence.",
    punishment: null,
    status: "active",
    keywords: ["consent", "good faith", "prevention of harm", "no grievous hurt", "justification"],
    aliases: ["Consent to prevent harm"],
  },
  {
    id: "bns-26",
    act_id: "act-bns",
    section_number: "26",
    title: "Act not intended to cause death, done by consent in good faith for person's benefit",
    official_text:
      "Nothing is an offence which is done by a person who is not a medical practitioner, and who, in good faith and without any criminal intention to cause harm, and without due care and caution, does any act not intended to cause death, done by consent, either express or implied, of the person in danger, for that person's benefit.",
    simplified_explanation:
      "A non-medical person acting in good faith, without intending to cause death, with the consent of the person in danger for that person's benefit, commits no offence even if care and caution are lacking.",
    punishment: null,
    status: "active",
    keywords: ["consent", "good faith", "benefit", "non-medical", "no criminal intent"],
    aliases: ["Act for benefit by consent"],
  },
  {
    id: "bns-27",
    act_id: "act-bns",
    section_number: "27",
    title: "Act done in good faith for benefit of child or person with mental illness",
    official_text:
      "Nothing is an offence which is done in good faith for the benefit of a child under twelve years, or of a person with mental illness, by or by consent, either express or implied, of the guardian or other person having lawful charge of that person.",
    simplified_explanation:
      "An act done in good faith for the benefit of a child under twelve or a mentally ill person, with the consent of their guardian, is not an offence.",
    punishment: null,
    status: "active",
    keywords: ["child", "mental illness", "good faith", "guardian consent", "benefit"],
    aliases: ["Benefit of child or mentally ill person"],
  },
  {
    id: "bns-28",
    act_id: "act-bns",
    section_number: "28",
    title: "Consent known to be given under fear or misconception",
    official_text:
      "A consent which is given under fear or misconception is not a consent within the meaning of sections 25 to 27, unless the person doing the act knows, or has reason to believe, that the consent was given under fear or misconception.",
    simplified_explanation:
      "Consent obtained through fear or mistake is not valid consent, unless the person doing the act knew or should have known about the fear or misconception.",
    punishment: null,
    status: "active",
    keywords: ["consent", "fear", "misconception", "invalid consent", "knowledge"],
    aliases: ["Invalid consent"],
  },
  {
    id: "bns-29",
    act_id: "act-bns",
    section_number: "29",
    title: "Exclusion of acts which are offences independently of harm caused",
    official_text:
      "The exceptions in sections 25 to 27 do not extend to any act which is not independently of the harm it causes, or the intent to cause harm, an offence under this Sanhita.",
    simplified_explanation:
      "The consent-based defences don't apply to acts that are offences in their own right, regardless of the harm caused or intended.",
    punishment: null,
    status: "active",
    keywords: ["exception", "independently of harm", "offence", "consent", "scope"],
    aliases: ["Scope of consent exceptions"],
  },
  {
    id: "bns-30",
    act_id: "act-bns",
    section_number: "30",
    title: "Act done in good faith for benefit of a person without consent",
    official_text:
      "Nothing is an offence which is done in good faith for the benefit of a person without his consent, if the person is, by reason of youth, mental illness or intoxication, unable to understand the nature of the act, or if the person is given to understand that he would have consented had he been able to understand the nature of the act.",
    simplified_explanation:
      "Acting in good faith for someone's benefit without their consent is not an offence if that person cannot understand the act due to age, mental illness, or intoxication.",
    punishment: null,
    status: "active",
    keywords: ["good faith", "without consent", "benefit", "incapacity", "youth", "mental illness"],
    aliases: ["Act for benefit without consent"],
  },
  {
    id: "bns-31",
    act_id: "act-bns",
    section_number: "31",
    title: "Communication made in good faith",
    official_text:
      "No communication made in good faith is an offence if it is made for the benefit of the person to whom it is made.",
    simplified_explanation:
      "Any communication made honestly and in good faith for the recipient's benefit is not an offence.",
    punishment: null,
    status: "active",
    keywords: ["communication", "good faith", "benefit", "no offence", "privilege"],
    aliases: ["Privileged communication"],
  },
  {
    id: "bns-32",
    act_id: "act-bns",
    section_number: "32",
    title: "Act to which a person is compelled by threats",
    official_text:
      "Nothing is an offence which is done by a person who is compelled to do it by threats which, at the time of doing it, reasonably cause the apprehension that instant death to that person will otherwise be the consequence, provided the person doing the act had not premeditated the harm or had not reason to believe that the threat would be carried out.",
    simplified_explanation:
      "If someone is forced to commit an act under threat of instant death, it is not an offence, provided they did not plan the harm beforehand and had no reason to believe the threat would actually be carried out.",
    punishment: null,
    status: "active",
    keywords: ["compulsion", "threats", "instant death", "duress", "defence"],
    aliases: ["Duress defence", "Threat of instant death"],
  },
  {
    id: "bns-33",
    act_id: "act-bns",
    section_number: "33",
    title: "Act causing slight harm",
    official_text:
      "Nothing is an offence which causes or is intended to cause no more than slight harm, or which is done by a person who was not aware of any probable risk of causing such harm.",
    simplified_explanation:
      "An act that causes only slight harm and was not done with awareness of any probable risk of greater harm is not an offence.",
    punishment: null,
    status: "active",
    keywords: ["slight harm", "de minimis", "trivial", "no risk", "trifling"],
    aliases: ["De minimis non curat lex"],
  },

  // --- Right of Private Defence ---
  {
    id: "bns-34",
    act_id: "act-bns",
    section_number: "34",
    title: "Things done in private defence",
    official_text:
      "Nothing is an offence which is done in the exercise of the right of private defence, provided the act done is not intended to cause more harm than is necessary for the purpose of defence.",
    simplified_explanation:
      "An act done in legitimate self-defence is not an offence, as long as the force used is not more than necessary to protect oneself.",
    punishment: null,
    status: "active",
    keywords: ["private defence", "self defence", "necessary force", "justification"],
    aliases: ["Self defence", "Private defence"],
  },
  {
    id: "bns-35",
    act_id: "act-bns",
    section_number: "35",
    title: "Right of private defence of body and of property",
    official_text:
      "Everyone has a right of private defence, subject to the restrictions contained in this Sanhita, against any person who causes or attempts to cause an offence against his body, or against the body of any person in his care, or against his property or the property of any person in his care.",
    simplified_explanation:
      "Every person has the right to defend their own body, the body of anyone in their care, and their property or the property of anyone in their care, subject to the limitations set out in the BNS.",
    punishment: null,
    status: "active",
    keywords: ["right of private defence", "defence of body", "defence of property", "personal safety"],
    aliases: ["Defence of body and property"],
  },
  {
    id: "bns-36",
    act_id: "act-bns",
    section_number: "36",
    title: "Right of private defence against act of person of unsound mind",
    official_text:
      "The right of private defence of the body extends, under the restrictions mentioned in this Sanhita, to the voluntary causing of death or of any other harm to the assailant, if the act of the person against whom the right of private defence is exercised causes a reasonable apprehension of death or of grievous hurt.",
    simplified_explanation:
      "The right of self-defence can extend to causing death or serious injury to an attacker—even a person of unsound mind—when there is a reasonable fear of death or grievous hurt.",
    punishment: null,
    status: "active",
    keywords: ["private defence", "unsound mind", "grievous hurt", "assailant", "apprehension"],
    aliases: ["Defence against mentally ill attacker"],
  },
  {
    id: "bns-37",
    act_id: "act-bns",
    section_number: "37",
    title: "Acts against which there is no right of private defence",
    official_text:
      "There is no right of private defence against an act which does not reasonably cause the apprehension of death or of grievous hurt, if done, or attempted to be done, by a public servant acting in good faith under colour of his office, though that act may not be strictly justifiable by law.",
    simplified_explanation:
      "You cannot claim private defence against a public servant acting in good faith in their official capacity, even if the act is not strictly lawful.",
    punishment: null,
    status: "active",
    keywords: ["no private defence", "public servant", "good faith", "official duty", "restriction"],
    aliases: ["Restrictions on private defence"],
  },
  {
    id: "bns-38",
    act_id: "act-bns",
    section_number: "38",
    title: "When right of private defence of body extends to causing death",
    official_text:
      "The right of private defence of the body extends to the voluntary causing of death or of any other harm to the assailant, if the offence which occasions the exercise of the right is of such a nature as to reasonably cause the apprehension that death or grievous hurt will be the consequence if the right of private defence is not exercised.",
    simplified_explanation:
      "You may use lethal force in self-defence if the attack is of such a nature that you reasonably fear it will result in death or grievous hurt if you don't defend yourself.",
    punishment: null,
    status: "active",
    keywords: ["death", "right of private defence", "body", "grievous hurt", "lethal force"],
    aliases: ["Right to cause death in self defence"],
  },
  {
    id: "bns-39",
    act_id: "act-bns",
    section_number: "39",
    title: "When right extends to causing any harm other than death",
    official_text:
      "The right of private defence of the body extends to the voluntary causing of any harm to the assailant, other than death, if the offence which occasions the exercise of the right is not of such a nature as to reasonably cause the apprehension that death or grievous hurt will be the consequence if the right of private defence is not exercised.",
    simplified_explanation:
      "When the attack doesn't reasonably threaten death or grievous hurt, you can still defend yourself but only with force short of lethal.",
    punishment: null,
    status: "active",
    keywords: ["non-lethal force", "private defence", "body", "less than death", "harm"],
    aliases: ["Non-lethal private defence"],
  },
  {
    id: "bns-40",
    act_id: "act-bns",
    section_number: "40",
    title: "Commencement and continuance of right of private defence of body",
    official_text:
      "The right of private defence of the body commences when a reasonable apprehension of danger to the body arises from an attempt or threat to commit the offence, though the offence may not have been committed, and continues as long as such apprehension continues.",
    simplified_explanation:
      "Your right to defend your body begins as soon as you reasonably fear an attack and lasts as long as that fear persists.",
    punishment: null,
    status: "active",
    keywords: ["commencement", "continuance", "private defence", "body", "apprehension"],
    aliases: ["When private defence of body begins and ends"],
  },
  {
    id: "bns-41",
    act_id: "act-bns",
    section_number: "41",
    title: "When right of private defence of property extends to causing death",
    official_text:
      "The right of private defence of property extends to the voluntary causing of death or of any other harm to the wrongdoer, if the offence which occasions the exercise of the right is of such a nature as to reasonably cause the apprehension that death or grievous hurt will be the consequence if the right of private defence is not exercised.",
    simplified_explanation:
      "You can use lethal force to defend your property only if the threat to your property also poses a reasonable fear of death or grievous hurt.",
    punishment: null,
    status: "active",
    keywords: ["private defence", "property", "death", "grievous hurt", "lethal force"],
    aliases: ["Right to cause death defending property"],
  },
  {
    id: "bns-42",
    act_id: "act-bns",
    section_number: "42",
    title: "When right extends to causing any harm other than death (property)",
    official_text:
      "The right of private defence of property extends to the voluntary causing of any harm to the wrongdoer, other than death, if the offence which occasions the exercise of the right is not of such a nature as to reasonably cause the apprehension that death or grievous hurt will be the consequence if the right of private defence is not exercised.",
    simplified_explanation:
      "When defending property without threat of death or grievous hurt, you may use force short of lethal.",
    punishment: null,
    status: "active",
    keywords: ["non-lethal force", "private defence", "property", "harm", "wrongdoer"],
    aliases: ["Non-lethal defence of property"],
  },
  {
    id: "bns-43",
    act_id: "act-bns",
    section_number: "43",
    title: "Commencement and continuance of right of private defence of property",
    official_text:
      "The right of private defence of property commences when a reasonable apprehension of danger to the property arises from an attempt or threat to commit the offence, though the offence may not have been committed, and continues as long as such apprehension continues.",
    simplified_explanation:
      "Your right to defend property starts when you reasonably fear an attempt or threat to commit an offence against it and lasts as long as that fear continues.",
    punishment: null,
    status: "active",
    keywords: ["commencement", "continuance", "private defence", "property", "apprehension"],
    aliases: ["When private defence of property begins and ends"],
  },
  {
    id: "bns-44",
    act_id: "act-bns",
    section_number: "44",
    title: "Right of private defence against deadly assault when there is risk of harm to innocent person",
    official_text:
      "If in the exercise of the right of private defence against an assault which reasonably causes the apprehension of death, the defender is so situated that he cannot effectually exercise that right without risk of harm to an innocent person, the right of private defence extends to the running of that risk.",
    simplified_explanation:
      "If defending against a deadly attack but doing so risks harm to an innocent bystander, the law still permits you to exercise self-defence even at that risk.",
    punishment: null,
    status: "active",
    keywords: ["deadly assault", "innocent person", "risk", "private defence", "justified force"],
    aliases: ["Risk to bystander in self defence"],
  },

  // ============================================================
  // CHAPTER IV — OF ABETMENT, CRIMINAL CONSPIRACY AND ATTEMPT (Sections 45–62)
  // ============================================================
  {
    id: "bns-45",
    act_id: "act-bns",
    section_number: "45",
    title: "Abetment of a thing",
    official_text:
      "A person abets the doing of a thing when he— (i) instigates any person to do that thing; or (ii) engages with one or more other person or persons in any conspiracy for the doing of that thing; or (iii) aids, by any act or illegal omission, the doing of that thing.",
    simplified_explanation:
      "Abetting an act means: (1) instigating or encouraging someone to do it, (2) conspiring with others to do it, or (3) helping or assisting in doing it.",
    punishment: null,
    status: "active",
    keywords: ["abetment", "instigation", "conspiracy", "aid", "illegal omission"],
    aliases: ["Abetment defined"],
  },
  {
    id: "bns-46",
    act_id: "act-bns",
    section_number: "46",
    title: "Abettor defined",
    official_text:
      "Whoever abets the doing of a thing is said to be an abettor, and when several persons in concert form an intention to commit an offence and engage in a conspiracy for that purpose, each and every one of them is an abettor.",
    simplified_explanation:
      "An abettor is anyone who instigates, conspires, or aids in the commission of an offence. In a conspiracy, every conspirator is an abettor.",
    punishment: null,
    status: "active",
    keywords: ["abettor", "definition", "conspiracy", "concert", "instigator"],
    aliases: ["Abettor defined"],
  },
  {
    id: "bns-47",
    act_id: "act-bns",
    section_number: "47",
    title: "Abetment in India of offences outside India",
    official_text:
      "A person abets an offence within the meaning of this Sanhita who, in India, abets the commission of any act which would constitute an offence if committed in India, in any place without and beyond India.",
    simplified_explanation:
      "If you instigate, conspire, or aid in an offence from within India—even if the actual act would occur outside India—you are guilty of abetment.",
    punishment: "Same punishment as for the offence abetted",
    status: "active",
    keywords: ["abetment", "outside India", "extra-territorial", "India", "jurisdiction"],
    aliases: ["Abetment outside India"],
  },
  {
    id: "bns-48",
    act_id: "act-bns",
    section_number: "48",
    title: "Abetment outside India for offence in India",
    official_text:
      "A person abets an offence within the meaning of this Sanhita who, without and beyond India, abets the commission of any act which would constitute an offence if committed in India.",
    simplified_explanation:
      "Even from outside India, if someone abets an act that would be an offence if committed in India, they are guilty of abetment.",
    punishment: "Same punishment as for the offence abetted",
    status: "active",
    keywords: ["abetment", "outside India", "extra-territorial", "jurisdiction", "offence in India"],
    aliases: ["Abetment from outside India"],
  },
  {
    id: "bns-49",
    act_id: "act-bns",
    section_number: "49",
    title: "Punishment of abetment if act abetted is committed",
    official_text:
      "Whoever abets the commission of an offence shall, if the act abetted is committed in consequence of the abetment, and no express provision is made by this Sanhita for the punishment of such abetment, be punished with the punishment provided for the offence.",
    simplified_explanation:
      "An abettor receives the same punishment as the person who actually commits the offence, unless the BNS provides a specific punishment for the abetment.",
    punishment: "Same punishment as provided for the offence abetted",
    status: "active",
    keywords: ["punishment", "abetment", "act committed", "consequence", "no express provision"],
    aliases: ["Abetment punishment when act committed"],
  },
  {
    id: "bns-50",
    act_id: "act-bns",
    section_number: "50",
    title: "Punishment of abetment if person abetted does act with different intention",
    official_text:
      "Whoever abets the commission of an offence shall, if the person abetted does the act with a different intention from that of the abettor, be punished with the punishment provided for the offence.",
    simplified_explanation:
      "An abettor is still punished for the offence even if the actual offender acted with a different intention than the abettor intended.",
    punishment: "Same punishment as provided for the offence abetted",
    status: "active",
    keywords: ["different intention", "abettor", "punishment", "person abetted", "offence"],
    aliases: ["Abetment with different intention"],
  },
  {
    id: "bns-51",
    act_id: "act-bns",
    section_number: "51",
    title: "Liability of abettor when one act abetted and different act done",
    official_text:
      "Where a person abets the commission of an offence, and a different act is done, the abettor is liable for the act done in the same manner and to the same extent as if he had directly abetted that act, if the act done was likely to cause or might have been committed in consequence of the abetment.",
    simplified_explanation:
      "If the abettor instigated one act but the actual offender does something different, the abettor is still liable for what was actually done—provided it was a likely consequence of the abetment.",
    punishment: "Same punishment as for the offence actually committed",
    status: "active",
    keywords: ["different act", "abettor liability", "consequence", "abetment", "direct abetment"],
    aliases: ["Abettor liability for different act"],
  },
  {
    id: "bns-52",
    act_id: "act-bns",
    section_number: "52",
    title: "Abettor when liable to cumulative punishment",
    official_text:
      "Where an abettor is liable to punishment for the act abetted and also for the act done, he is liable to receive cumulative punishment, provided such punishment is not greater than the punishment to which he would be liable if he had been convicted of the offence which the act constitutes.",
    simplified_explanation:
      "An abettor can be punished both for the abetment and for the actual act done, but the total punishment cannot exceed the maximum for the offence itself.",
    punishment: "Cumulative punishment up to the maximum for the offence",
    status: "active",
    keywords: ["cumulative punishment", "abettor", "act abetted", "act done", "maximum punishment"],
    aliases: ["Cumulative abetment punishment"],
  },
  {
    id: "bns-53",
    act_id: "act-bns",
    section_number: "53",
    title: "Liability of abettor for effect caused by act abetted different from that intended",
    official_text:
      "Where a person abets the commission of an offence, and the effect caused by the act done in consequence of the abetment is different from the effect intended by the abettor, the abettor is liable to punishment for the offence which the act done constitutes.",
    simplified_explanation:
      "If an abettor instigated an offence and the actual result differs from what the abettor intended, the abettor is still punished for the offence as actually committed.",
    punishment: "Punishment for the offence as actually constituted",
    status: "active",
    keywords: ["different effect", "abettor", "consequence", "intended effect", "liability"],
    aliases: ["Abettor for unintended effect"],
  },
  {
    id: "bns-54",
    act_id: "act-bns",
    section_number: "54",
    title: "Abettor present when offence is committed",
    official_text:
      "Where an abettor is present when the act is committed in consequence of his abetment, he shall be punished with the same punishment as if he had directly abetted the act.",
    simplified_explanation:
      "If the abettor is present when the crime happens as a result of their instigation, they are punished as if they had committed the offence themselves.",
    punishment: "Same punishment as for the offence abetted",
    status: "active",
    keywords: ["abettor present", "offence committed", "direct abetment", "presence", "punishment"],
    aliases: ["Abettor present at crime"],
  },
  {
    id: "bns-55",
    act_id: "act-bns",
    section_number: "55",
    title: "Abetment of offence punishable with death or imprisonment for life",
    official_text:
      "Whoever abets the commission of an offence punishable with death or imprisonment for life, shall, if the offence is not committed in consequence of the abetment, be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    simplified_explanation:
      "If someone abets a crime punishable by death or life imprisonment but the crime is not actually committed, they can be imprisoned for up to seven years and fined.",
    punishment: "Imprisonment up to 7 years and fine",
    status: "active",
    keywords: ["death", "life imprisonment", "abetment", "not committed", "seven years"],
    aliases: ["Abetment of capital offence"],
  },
  {
    id: "bns-56",
    act_id: "act-bns",
    section_number: "56",
    title: "Abetment of offence punishable with imprisonment",
    official_text:
      "Whoever abets the commission of an offence punishable with imprisonment, shall, if the offence is not committed in consequence of the abetment, be punished with imprisonment of either description for a term which may extend to one-fourth of the term of imprisonment provided for the offence, or with fine, or with both.",
    simplified_explanation:
      "Abetting an offence punishable by imprisonment, where the offence is not actually committed, carries up to one-quarter of the prescribed prison term, or a fine, or both.",
    punishment: "Imprisonment up to one-fourth of the maximum term for the offence, or fine, or both",
    status: "active",
    keywords: ["abetment", "imprisonment", "one-fourth", "fine", "offence not committed"],
    aliases: ["Abetment of imprisonment offence"],
  },
  {
    id: "bns-57",
    act_id: "act-bns",
    section_number: "57",
    title: "Abetting commission of offence by public or by more than ten persons",
    official_text:
      "Whoever abets the commission of an offence by the public generally or by more than ten persons, shall, if the offence is not committed in consequence of the abetment, be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    simplified_explanation:
      "Abetting an offence to be committed by the public at large or by ten or more persons carries imprisonment up to three years, or a fine, or both—even if the offence is never carried out.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    status: "active",
    keywords: ["public", "more than ten persons", "abetment", "three years", "collective crime"],
    aliases: ["Abetment by public or group"],
  },
  {
    id: "bns-58",
    act_id: "act-bns",
    section_number: "58",
    title: "Concealing design to commit offence punishable with death or imprisonment for life",
    official_text:
      "Whoever, knowing that a design to commit an offence punishable with death or imprisonment for life exists, conceals such design, or intends to facilitate or knows it to be likely that such concealment will facilitate the commission of the offence, shall be punished with imprisonment of either description for a term which may extend to seven years, if any act be done towards the commission of the offence.",
    simplified_explanation:
      "If you know about a plan to commit a crime punishable by death or life imprisonment and you conceal it—with intent to help or knowing it will help the crime—you can be imprisoned up to seven years if the crime is furthered.",
    punishment: "Imprisonment up to 7 years",
    status: "active",
    keywords: ["concealing design", "death", "life imprisonment", "facilitate", "concealment"],
    aliases: ["Concealing plan for capital offence"],
  },
  {
    id: "bns-59",
    act_id: "act-bns",
    section_number: "59",
    title: "Public servant concealing design to commit offence which it is his duty to prevent",
    official_text:
      "Whoever, being a public servant, and whose duty it is to prevent the commission of an offence, knowingly conceals a design to commit such offence, or intends to facilitate or knows it to be likely that such concealment will facilitate the commission of the offence, shall be punished with imprisonment of either description for a term which may extend to the punishment provided for the offence, if the offence is committed.",
    simplified_explanation:
      "A public servant who knows about a crime being planned and fails to prevent it—concealing the design—can be punished up to the same penalty as the offence itself if the crime occurs.",
    punishment: "Punishment up to that provided for the offence concealed",
    status: "active",
    keywords: ["public servant", "concealing", "duty", "design", "offence", "facilitate"],
    aliases: ["Public servant concealment of offence"],
  },
  {
    id: "bns-60",
    act_id: "act-bns",
    section_number: "60",
    title: "Concealing design to commit offence punishable with imprisonment",
    official_text:
      "Whoever, knowing that a design to commit an offence punishable with imprisonment exists, conceals such design, or intends to facilitate or knows it to be likely that such concealment will facilitate the commission of the offence, shall be punished with imprisonment of either description for a term which may extend to one-fourth of the term of imprisonment provided for the offence, or with fine.",
    simplified_explanation:
      "Concealing a plan to commit an offence punishable by imprisonment—knowingly and with intent to facilitate—carries up to one-quarter of the prescribed imprisonment or a fine.",
    punishment: "Imprisonment up to one-fourth of the maximum term for the offence, or fine",
    status: "active",
    keywords: ["concealing design", "imprisonment", "facilitate", "concealment", "one-fourth"],
    aliases: ["Concealing plan for imprisonment offence"],
  },
  {
    id: "bns-61",
    act_id: "act-bns",
    section_number: "61",
    title: "Criminal conspiracy defined",
    official_text:
      "When two or more persons agree to do, or cause to be done— (1) an illegal act, or (2) an act which is not illegal by illegal means, such an agreement is designated a criminal conspiracy.",
    simplified_explanation:
      "A criminal conspiracy is when two or more people agree to commit an illegal act, or to commit a legal act through illegal means.",
    punishment: null,
    status: "active",
    keywords: ["criminal conspiracy", "agreement", "two or more persons", "illegal act", "illegal means"],
    aliases: ["Conspiracy defined"],
  },
  {
    id: "bns-62",
    act_id: "act-bns",
    section_number: "62",
    title: "Punishment for criminal conspiracy",
    official_text:
      "Whoever is a party to a criminal conspiracy to commit an offence punishable with death, imprisonment for life, or rigorous imprisonment for a term of two years or upwards, shall be punished in the same manner as if he had abetted such offence. For offences punishable with imprisonment for a term less than two years, the conspiracy shall be an offence punishable with imprisonment of either description for a term not exceeding six months, or with fine, or with both.",
    simplified_explanation:
      "Being part of a criminal conspiracy to commit a serious offence (death, life, or 2+ years rigorous imprisonment) is punished as severely as abetting that offence. For less serious conspiracies, the punishment is up to six months imprisonment or a fine.",
    punishment: "Same punishment as for abetment of the offence; for lesser offences, imprisonment up to 6 months or fine",
    status: "active",
    keywords: ["criminal conspiracy", "punishment", "death", "life imprisonment", "rigorous imprisonment", "abettor"],
    aliases: ["Conspiracy punishment"],
  },

  // ============================================================
  // CHAPTER V — OFFENCES AGAINST WOMAN AND CHILD (Sections 63–99)
  // ============================================================
  {
    id: "bns-63",
    act_id: "act-bns",
    section_number: "63",
    title: "Kidnapping from India",
    official_text:
      "Whoever unlawfully removes or causes to be removed from India any person below the age of eighteen years, or any woman, intending to cause such person to be secretly confined or detained, or intending to cause such person to be delivered into the keeping of another person, is guilty of kidnapping.",
    simplified_explanation:
      "Illegally taking a child under eighteen or a woman out of India with the intent to secretly confine or deliver them to another person constitutes kidnapping.",
    punishment: "Imprisonment for up to 7 years and fine",
    status: "active",
    keywords: ["kidnapping", "India", "child", "woman", "secret confinement", "unlawful removal"],
    aliases: ["Kidnapping from India"],
  },
  {
    id: "bns-64",
    act_id: "act-bns",
    section_number: "64",
    title: "Kidnapping from lawful guardianship",
    official_text:
      "Whoever takes or entices any minor under fourteen years of age if a male, or under sixteen years of age if a female, out of the keeping of the lawful guardian of such minor without the consent of such guardian, is said to kidnap such minor from lawful guardianship.",
    simplified_explanation:
      "Taking a boy under fourteen or a girl under sixteen away from their lawful guardian without the guardian's consent is kidnapping from lawful guardianship.",
    punishment: "Imprisonment for up to 7 years and fine",
    status: "active",
    keywords: ["kidnapping", "lawful guardianship", "minor", "male", "female", "guardian"],
    aliases: ["Kidnapping from guardian"],
  },
  {
    id: "bns-65",
    act_id: "act-bns",
    section_number: "65",
    title: "Abduction",
    official_text:
      "Whoever, by force compels, or by any deceitful means induces, any person to go from any place, is said to abduct that person.",
    simplified_explanation:
      "Forcibly compelling or fraudulently inducing someone to leave a place constitutes abduction.",
    punishment: "Imprisonment for up to 7 years and fine",
    status: "active",
    keywords: ["abduction", "force", "deceitful means", "compel", "induce"],
    aliases: ["Abduction defined"],
  },
  {
    id: "bns-66",
    act_id: "act-bns",
    section_number: "66",
    title: "Kidnapping or abducting in order to murder",
    official_text:
      "Whoever kidnaps or abducts any person with the intention of causing that person to be murdered, or knowing it to be likely that such person will be murdered, shall be punished with imprisonment for life, or with rigorous imprisonment for a term which may extend to ten years, and shall also be liable to fine.",
    simplified_explanation:
      "Kidnapping or abducting someone with the intent to murder them, or knowing they are likely to be murdered, carries life imprisonment or up to ten years rigorous imprisonment plus a fine.",
    punishment: "Imprisonment for life, or rigorous imprisonment up to 10 years, and fine",
    status: "active",
    keywords: ["kidnapping", "abduction", "murder", "intention", "life imprisonment"],
    aliases: ["Kidnapping to murder"],
  },
  {
    id: "bns-67",
    act_id: "act-bns",
    section_number: "67",
    title: "Kidnapping or abducting for ransom or grievous hurt",
    official_text:
      "Whoever kidnaps or abducts any person and causes grievous hurt to be caused, or uses criminal force, in the course of such kidnapping or abduction, shall be punished with rigorous imprisonment for a term which shall not be less than ten years, but which may extend to imprisonment for life, and shall also be liable to fine.",
    simplified_explanation:
      "Kidnapping or abducting someone and causing grievous hurt or using criminal force carries a minimum of ten years rigorous imprisonment up to life, plus a fine.",
    punishment: "Rigorous imprisonment not less than 10 years, up to life, and fine",
    status: "active",
    keywords: ["kidnapping", "abduction", "grievous hurt", "criminal force", "ransom"],
    aliases: ["Kidnapping with hurt"],
  },
  {
    id: "bns-68",
    act_id: "act-bns",
    section_number: "68",
    title: "Kidnapping or abducting woman to compel marriage",
    official_text:
      "Whoever kidnaps or abducts any woman with intent that she may be compelled, or knowing it to be likely that she will be compelled, to marry any person against her will, shall be punished with rigorous imprisonment for a term which may extend to seven years, and shall also be liable to fine.",
    simplified_explanation:
      "Kidnapping or abducting a woman with the intent or knowledge that she will be forced into marriage against her will carries rigorous imprisonment up to seven years and a fine.",
    punishment: "Rigorous imprisonment up to 7 years and fine",
    status: "active",
    keywords: ["kidnapping", "abduction", "woman", "forced marriage", "compel", "will"],
    aliases: ["Kidnapping for forced marriage"],
  },
  {
    id: "bns-69",
    act_id: "act-bns",
    section_number: "69",
    title: "Kidnapping or abducting in order to subject person to grievous hurt, slavery, etc.",
    official_text:
      "Whoever kidnaps or abducts any person with intent to cause that person to be secretly and wrongfully confined, or to be subjected to grievous hurt, or to be carried out of India, or to be sold or disposed of as a slave, shall be punished with imprisonment for a term which may extend to ten years, and shall also be liable to fine.",
    simplified_explanation:
      "Kidnapping or abducting someone with the intent to secretly confine, cause grievous hurt, remove from India, or sell as a slave carries up to ten years imprisonment and a fine.",
    punishment: "Imprisonment up to 10 years and fine",
    status: "active",
    keywords: ["kidnapping", "abduction", "grievous hurt", "slavery", "wrongful confinement"],
    aliases: ["Kidnapping for slavery or confinement"],
  },
  {
    id: "bns-70",
    act_id: "act-bns",
    section_number: "70",
    title: "Importation of girl from foreign country",
    official_text:
      "Whoever imports into India any girl below the age of twenty-one years, knowing or having reason to believe that such girl will be forced or seduced to illicit intercourse with any person, shall be punished with imprisonment for a term which may extend to ten years and shall also be liable to fine.",
    simplified_explanation:
      "Importing a girl under twenty-one into India, knowing or believing she will be forced or seduced into illicit intercourse, carries up to ten years imprisonment and a fine.",
    punishment: "Imprisonment up to 10 years and fine",
    status: "active",
    keywords: ["importation", "foreign country", "girl", "illicit intercourse", "seduction"],
    aliases: ["Importation of girl"],
  },
  {
    id: "bns-71",
    act_id: "act-bns",
    section_number: "71",
    title: "Wrongful concealment or keeping in confinement of kidnapped or abducted person",
    official_text:
      "Whoever, knowing that any person has been kidnapped or abducted wrongfully conceals or keeps such person in confinement, shall be punished in the same manner as if he had kidnapped or abducted such person with the same intention or knowledge.",
    simplified_explanation:
      "Concealing or confining a kidnapped or abducted person is punishable as severely as if the person had kidnapped them in the first place.",
    punishment: "Same punishment as for the kidnapping or abduction",
    status: "active",
    keywords: ["wrongful concealment", "confinement", "kidnapped person", "abducted person"],
    aliases: ["Concealment of kidnapped person"],
  },
  {
    id: "bns-72",
    act_id: "act-bns",
    section_number: "72",
    title: "Habitual dealing in slaves",
    official_text:
      "Whoever habitually imports, exports, removes, buys, sells, traffics, or deals in slaves, shall be punished with imprisonment for life, or with imprisonment of either description for a term not exceeding ten years, and shall also be liable to fine.",
    simplified_explanation:
      "Habitually dealing in slaves—in any form from import to sale—is punishable with life imprisonment or up to ten years imprisonment and a fine.",
    punishment: "Imprisonment for life, or up to 10 years, and fine",
    status: "active",
    keywords: ["slavery", "slave dealing", "habitual", "trafficking", "life imprisonment"],
    aliases: ["Slave dealing"],
  },
  {
    id: "bns-73",
    act_id: "act-bns",
    section_number: "73",
    title: "Unlawful compulsory labour",
    official_text:
      "Whoever unlawfully compels any person to labour against the will of that person, shall be punished with imprisonment of either description for a term which may extend to one year, or with fine, or with both.",
    simplified_explanation:
      "Forcing someone to work against their will is punishable by up to one year imprisonment, a fine, or both.",
    punishment: "Imprisonment up to 1 year, or fine, or both",
    status: "active",
    keywords: ["forced labour", "unlawful", "compulsion", "against will", "compulsory labour"],
    aliases: ["Forced labour"],
  },
  {
    id: "bns-74",
    act_id: "act-bns",
    section_number: "74",
    title: "Exposure and abandonment of child under twelve years",
    official_text:
      "Whoever, being the parent or having the care of a child below the age of twelve years, intentionally omits to furnish such child with food, clothing, and lodging, or exposes such child in any place with the intention of wholly abandoning it, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    simplified_explanation:
      "A parent or caregiver who intentionally fails to provide food, clothing, or shelter to a child under twelve—or abandons the child—faces up to seven years imprisonment and a fine.",
    punishment: "Imprisonment up to 7 years and fine",
    status: "active",
    keywords: ["abandonment", "child", "exposure", "parent", "neglect", "twelve years"],
    aliases: ["Abandonment of child"],
  },
  {
    id: "bns-75",
    act_id: "act-bns",
    section_number: "75",
    title: "Concealment of birth by secret disposal of dead body",
    official_text:
      "Whoever, by secretly burying or otherwise disposing of the dead body of a child, conceals or endeavours to conceal the birth of such child, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    simplified_explanation:
      "Hiding the birth of a child by secretly disposing of the child's dead body carries up to two years imprisonment, a fine, or both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    status: "active",
    keywords: ["concealment of birth", "secret disposal", "dead body", "child"],
    aliases: ["Concealment of birth"],
  },
  {
    id: "bns-76",
    act_id: "act-bns",
    section_number: "76",
    title: "Hiring, employing or engaging a child to commit an offence",
    official_text:
      "Whoever hires, employs or engages a child below the age of eighteen years to commit an offence shall be punished with imprisonment of either description for a term which may extend to three years and shall also be liable to fine.",
    simplified_explanation:
      "Using a child under eighteen to commit any crime carries up to three years imprisonment and a fine.",
    punishment: "Imprisonment up to 3 years and fine",
    status: "active",
    keywords: ["child", "hiring", "employing", "offence", "eighteen years"],
    aliases: ["Using child for offence"],
  },
  {
    id: "bns-77",
    act_id: "act-bns",
    section_number: "77",
    title: "Procuration of child",
    official_text:
      "Whoever, by means of any instrument or device, or by fraudulent trick or lure, procures or causes to be procured any child below the age of eighteen years to be taken out of India, or into any part of India with intent that such child shall be forced or seduced to illicit intercourse, shall be punished with imprisonment for a term which may extend to ten years, and shall also be liable to fine.",
    simplified_explanation:
      "Luring or tricking a child under eighteen out of India—or within India—with intent to force them into illicit intercourse carries up to ten years imprisonment and a fine.",
    punishment: "Imprisonment up to 10 years and fine",
    status: "active",
    keywords: ["procuration", "child", "fraudulent trick", "illicit intercourse", "eighteen years"],
    aliases: ["Procuration of child"],
  },
  {
    id: "bns-78",
    act_id: "act-bns",
    section_number: "78",
    title: "Kidnapping or abducting child under ten years with intent to steal",
    official_text:
      "Whoever kidnaps or abducts any child below the age of ten years with the intent to take dishonestly any movable property from the person of such child, shall be punished with rigorous imprisonment for a term which may extend to seven years, and shall also be liable to fine.",
    simplified_explanation:
      "Kidnapping or abducting a child under ten with the intent to steal property from the child carries rigorous imprisonment up to seven years and a fine.",
    punishment: "Rigorous imprisonment up to 7 years and fine",
    status: "active",
    keywords: ["kidnapping", "child", "ten years", "theft", "steal", "movable property"],
    aliases: ["Kidnapping child to steal"],
  },
  {
    id: "bns-79",
    act_id: "act-bns",
    section_number: "79",
    title: "Selling child for purposes of prostitution",
    official_text:
      "Whoever sells, lets to hire, or otherwise disposes of any child under the age of eighteen years, or uses such child for the purpose of prostitution or any unlawful sexual intercourse, or for any form of commercial sexual exploitation, shall be punished with rigorous imprisonment for a term which shall not be less than ten years, but which may extend to life, and shall also be liable to fine.",
    simplified_explanation:
      "Selling, hiring out, or using a child under eighteen for prostitution or sexual exploitation carries a minimum of ten years rigorous imprisonment up to life, plus a fine.",
    punishment: "Rigorous imprisonment not less than 10 years, up to life, and fine",
    status: "active",
    keywords: ["selling child", "prostitution", "sexual exploitation", "child trafficking", "eighteen years"],
    aliases: ["Sale of child for prostitution"],
  },
  {
    id: "bns-80",
    act_id: "act-bns",
    section_number: "80",
    title: "Buying child for purposes of prostitution",
    official_text:
      "Whoever purchases or takes possession of any child under the age of eighteen years for the purpose of prostitution or any unlawful sexual intercourse, or for any form of commercial sexual exploitation, shall be punished with rigorous imprisonment for a term which shall not be less than seven years, but which may extend to life, and shall also be liable to fine.",
    simplified_explanation:
      "Purchasing or taking possession of a child under eighteen for prostitution or sexual exploitation carries a minimum of seven years rigorous imprisonment up to life, plus a fine.",
    punishment: "Rigorous imprisonment not less than 7 years, up to life, and fine",
    status: "active",
    keywords: ["buying child", "prostitution", "sexual exploitation", "possession", "child trafficking"],
    aliases: ["Buying child for prostitution"],
  },
  {
    id: "bns-81",
    act_id: "act-bns",
    section_number: "81",
    title: "Marriage ceremony fraudulently gone through without lawful marriage",
    official_text:
      "Whoever, dishonestly or fraudulently goes through the ceremony of being married, knowing that he is not thereby lawfully married, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    simplified_explanation:
      "Going through a marriage ceremony dishonestly, knowing the marriage is not legally valid, carries up to seven years imprisonment and a fine.",
    punishment: "Imprisonment up to 7 years and fine",
    status: "active",
    keywords: ["fraudulent marriage", "ceremony", "dishonest", "not lawful", "marriage fraud"],
    aliases: ["Fraudulent marriage ceremony"],
  },
  {
    id: "bns-82",
    act_id: "act-bns",
    section_number: "82",
    title: "Enticing or taking away or detaining with criminal intent a married woman",
    official_text:
      "Whoever takes or entices away any woman who is, and whom he knows or has reason to believe to be, the wife of any other man, from that man, or from any person having the care of her on behalf of that man, with intent that she may have illicit intercourse with any person, or conceals or detains with such intent any such woman, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    simplified_explanation:
      "Taking, enticing, or detaining a married woman—knowing she is married—with the intent of illicit intercourse carries up to seven years imprisonment and a fine.",
    punishment: "Imprisonment up to 7 years and fine",
    status: "active",
    keywords: ["enticing", "married woman", "illicit intercourse", "detention", "criminal intent"],
    aliases: ["Enticement of married woman"],
  },
  {
    id: "bns-83",
    act_id: "act-bns",
    section_number: "83",
    title: "Husband or relative of husband of a woman subjecting her to cruelty",
    official_text:
      "Whoever, being the husband or the relative of the husband of a woman, subjects such woman to cruelty shall be punished with imprisonment for a term which may extend to three years, and shall also be liable to fine.",
    simplified_explanation:
      "A husband or his relative who subjects a woman to cruelty can be imprisoned for up to three years and fined.",
    punishment: "Imprisonment up to 3 years and fine",
    status: "active",
    keywords: ["cruelty", "husband", "relative", "woman", "domestic violence"],
    aliases: ["Domestic cruelty", "Cruelty by husband or relative"],
  },
  {
    id: "bns-84",
    act_id: "act-bns",
    section_number: "84",
    title: "Kidnapping, abducting or inducing woman to compel her marriage",
    official_text:
      "Whoever kidnaps or abducts any woman with intent to compel her marriage against her will, or knowing it to be likely that she will be compelled to marry against her will, shall be punished with rigorous imprisonment for a term which may extend to seven years, and shall also be liable to fine.",
    simplified_explanation:
      "Kidnapping or abducting a woman to force her into marriage—or knowing she will be forced—carries rigorous imprisonment up to seven years and a fine.",
    punishment: "Rigorous imprisonment up to 7 years and fine",
    status: "active",
    keywords: ["kidnapping", "abduction", "woman", "forced marriage", "compel", "will"],
    aliases: ["Inducing woman for marriage"],
  },
  {
    id: "bns-85",
    act_id: "act-bns",
    section_number: "85",
    title: "Causing miscarriage",
    official_text:
      "Whoever voluntarily causes a woman with child to miscarry, shall, if such miscarriage not be caused in good faith for the purpose of saving the life of the woman, be punished with imprisonment of either description for a term which may extend to three years, and shall also be liable to fine.",
    simplified_explanation:
      "Causing a pregnant woman to miscarry voluntarily—unless done in good faith to save her life—is punishable by up to three years imprisonment and a fine.",
    punishment: "Imprisonment up to 3 years and fine",
    status: "active",
    keywords: ["miscarriage", "abortion", "voluntarily", "good faith", "woman with child"],
    aliases: ["Causing miscarriage"],
  },
  {
    id: "bns-86",
    act_id: "act-bns",
    section_number: "86",
    title: "Causing miscarriage without woman's consent",
    official_text:
      "Whoever causes the miscarriage of a woman with child without her consent, shall be punished with imprisonment for life, or with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    simplified_explanation:
      "Forcibly causing a miscarriage without the woman's consent carries life imprisonment or up to ten years imprisonment and a fine.",
    punishment: "Imprisonment for life, or up to 10 years, and fine",
    status: "active",
    keywords: ["miscarriage", "without consent", "life imprisonment", "woman", "forced abortion"],
    aliases: ["Miscarriage without consent"],
  },
  {
    id: "bns-87",
    act_id: "act-bns",
    section_number: "87",
    title: "Death caused by act done with intent to cause miscarriage",
    official_text:
      "Whoever does any act with the intention of thereby causing the miscarriage of a woman with child, and thereby causes the death of such woman, shall be punished with imprisonment for life, or with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    simplified_explanation:
      "If a person intends to cause a miscarriage and the woman dies as a result, the punishment is life imprisonment or up to ten years imprisonment and a fine.",
    punishment: "Imprisonment for life, or up to 10 years, and fine",
    status: "active",
    keywords: ["miscarriage", "death", "intention", "woman with child", "act done"],
    aliases: ["Death from miscarriage attempt"],
  },
  {
    id: "bns-88",
    act_id: "act-bns",
    section_number: "88",
    title: "Act done with intent to prevent child being born alive or to cause it to die after birth",
    official_text:
      "Whoever before the birth of any child does any act with the intention of thereby preventing that child from being born alive or causing it to die after its birth, and does thereby prevent it from being born alive or causes it to die after its birth, shall be punished with imprisonment for life, or with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    simplified_explanation:
      "Doing anything to prevent a child from being born alive or to cause its death after birth carries life imprisonment or up to ten years imprisonment and a fine.",
    punishment: "Imprisonment for life, or up to 10 years, and fine",
    status: "active",
    keywords: ["prevent birth", "child death", "after birth", "life imprisonment", "infanticide"],
    aliases: ["Preventing live birth", "Infanticide"],
  },
  {
    id: "bns-89",
    act_id: "act-bns",
    section_number: "89",
    title: "Causing death of quick unborn child by act amounting to culpable homicide",
    official_text:
      "Whoever does any act, and thereby causes the death of a quick unborn child which would have been a child if it had been born alive, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    simplified_explanation:
      "Causing the death of a quick (living) unborn child through an act that constitutes culpable homicide carries up to ten years imprisonment and a fine.",
    punishment: "Imprisonment up to 10 years and fine",
    status: "active",
    keywords: ["quick unborn child", "culpable homicide", "death", "unborn child", "act causing death"],
    aliases: ["Killing unborn child"],
  },
  {
    id: "bns-90",
    act_id: "act-bns",
    section_number: "90",
    title: "Rash and negligent act causing miscarriage or hurt to pregnant woman",
    official_text:
      "Whoever, by doing any rash or negligent act not amounting to culpable homicide, causes the miscarriage of a woman with child, or hurts such woman, shall be punished with imprisonment of either description for a term which may extend to five years, and shall also be liable to fine.",
    simplified_explanation:
      "If a rash or negligent act (not amounting to culpable homicide) causes a miscarriage or hurts a pregnant woman, the punishment is up to five years imprisonment and a fine.",
    punishment: "Imprisonment up to 5 years and fine",
    status: "active",
    keywords: ["rash act", "negligent act", "miscarriage", "hurt", "pregnant woman"],
    aliases: ["Rash act causing miscarriage"],
  },
  {
    id: "bns-91",
    act_id: "act-bns",
    section_number: "91",
    title: "Exposure and abandonment of child under twelve years",
    official_text:
      "Whoever, being the parent or having the care of a child below the age of twelve years, intentionally omits to furnish such child with food, clothing, and lodging, or exposes such child in any place with the intention of wholly abandoning it, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    simplified_explanation:
      "A parent or caregiver who intentionally fails to provide a child under twelve with basic necessities—or abandons the child—faces up to seven years imprisonment and a fine.",
    punishment: "Imprisonment up to 7 years and fine",
    status: "active",
    keywords: ["exposure", "abandonment", "child", "food", "clothing", "lodging"],
    aliases: ["Exposure of child", "Abandonment of child"],
  },
  {
    id: "bns-92",
    act_id: "act-bns",
    section_number: "92",
    title: "Concealment of birth by secret disposal of dead body",
    official_text:
      "Whoever, by secretly burying or otherwise disposing of the dead body of a child, conceals or endeavours to conceal the birth of such child, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    simplified_explanation:
      "Secretly burying or disposing of a child's dead body to hide the birth is punishable by up to two years imprisonment, a fine, or both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    status: "active",
    keywords: ["concealment", "birth", "dead body", "secret disposal", "child"],
    aliases: ["Concealment of birth by disposal"],
  },
  {
    id: "bns-93",
    act_id: "act-bns",
    section_number: "93",
    title: "Hiring, employing or engaging a child to commit an offence",
    official_text:
      "Whoever hires, employs or engages a child below the age of eighteen years to commit an offence shall be punished with imprisonment of either description for a term which may extend to three years and shall also be liable to fine.",
    simplified_explanation:
      "Recruiting or using a child under eighteen to commit any crime is punishable by up to three years imprisonment and a fine.",
    punishment: "Imprisonment up to 3 years and fine",
    status: "active",
    keywords: ["hiring child", "employing child", "child", "offence", "eighteen years"],
    aliases: ["Using child for crime"],
  },
  {
    id: "bns-94",
    act_id: "act-bns",
    section_number: "94",
    title: "Procuration of child",
    official_text:
      "Whoever, by means of any instrument or device, or by fraudulent trick or lure, procures or causes to be procured any child below the age of eighteen years, with intent that such child shall be used for illicit intercourse, shall be punished with imprisonment for a term which may extend to ten years, and shall also be liable to fine.",
    simplified_explanation:
      "Using trickery or devices to procure a child under eighteen for illicit intercourse carries up to ten years imprisonment and a fine.",
    punishment: "Imprisonment up to 10 years and fine",
    status: "active",
    keywords: ["procuration", "child", "fraudulent", "illicit intercourse", "eighteen years"],
    aliases: ["Procuring child for illicit intercourse"],
  },
  {
    id: "bns-95",
    act_id: "act-bns",
    section_number: "95",
    title: "Kidnapping or abducting child under ten years with intent to steal",
    official_text:
      "Whoever kidnaps or abducts any child below the age of ten years with the intent to take dishonestly any movable property from the person of such child, shall be punished with rigorous imprisonment for a term which may extend to seven years, and shall also be liable to fine.",
    simplified_explanation:
      "Kidnapping or abducting a child under ten with the intent to steal their property carries rigorous imprisonment up to seven years and a fine.",
    punishment: "Rigorous imprisonment up to 7 years and fine",
    status: "active",
    keywords: ["kidnapping", "child", "ten years", "steal", "movable property", "abduction"],
    aliases: ["Kidnapping child to steal"],
  },
  {
    id: "bns-96",
    act_id: "act-bns",
    section_number: "96",
    title: "Selling child for purposes of prostitution",
    official_text:
      "Whoever sells, lets to hire, or otherwise disposes of any child under the age of eighteen years, or uses such child for the purpose of prostitution or any form of commercial sexual exploitation, shall be punished with rigorous imprisonment for a term which shall not be less than ten years, but which may extend to life, and shall also be liable to fine.",
    simplified_explanation:
      "Selling, hiring, or otherwise disposing of a child under eighteen for prostitution or sexual exploitation carries a minimum of ten years rigorous imprisonment up to life, plus a fine.",
    punishment: "Rigorous imprisonment not less than 10 years, up to life, and fine",
    status: "active",
    keywords: ["selling child", "prostitution", "commercial sexual exploitation", "child", "life imprisonment"],
    aliases: ["Sale of child"],
  },
  {
    id: "bns-97",
    act_id: "act-bns",
    section_number: "97",
    title: "Buying child for purposes of prostitution",
    official_text:
      "Whoever purchases or takes possession of any child under the age of eighteen years for the purpose of prostitution or any form of commercial sexual exploitation, shall be punished with rigorous imprisonment for a term which shall not be less than seven years, but which may extend to life, and shall also be liable to fine.",
    simplified_explanation:
      "Purchasing or taking possession of a child under eighteen for prostitution or commercial sexual exploitation carries a minimum of seven years rigorous imprisonment up to life, plus a fine.",
    punishment: "Rigorous imprisonment not less than 7 years, up to life, and fine",
    status: "active",
    keywords: ["buying child", "prostitution", "commercial sexual exploitation", "child", "possession"],
    aliases: ["Buying child for prostitution"],
  },
  {
    id: "bns-98",
    act_id: "act-bns",
    section_number: "98",
    title: "Selling child for purposes of prostitution (alternate provision)",
    official_text:
      "Whoever sells, lets to hire, or otherwise disposes of any child under the age of eighteen years with the intent that the child shall be used for prostitution or for any unlawful sexual intercourse, shall be punished with imprisonment for a term which may extend to ten years and shall also be liable to fine.",
    simplified_explanation:
      "Selling or disposing of a child under eighteen with the intent that the child be used for prostitution or unlawful sexual intercourse carries up to ten years imprisonment and a fine.",
    punishment: "Imprisonment up to 10 years and fine",
    status: "active",
    keywords: ["selling child", "prostitution", "unlawful sexual intercourse", "child", "disposal"],
    aliases: ["Selling child for prostitution"],
  },
  {
    id: "bns-99",
    act_id: "act-bns",
    section_number: "99",
    title: "Buying child for purposes of prostitution (alternate provision)",
    official_text:
      "Whoever purchases or takes possession of any child under the age of eighteen years with the intent that the child shall be used for prostitution or for any unlawful sexual intercourse, shall be punished with imprisonment for a term which may extend to seven years and shall also be liable to fine.",
    simplified_explanation:
      "Purchasing or taking possession of a child under eighteen with the intent to use the child for prostitution or unlawful sexual intercourse carries up to seven years imprisonment and a fine.",
    punishment: "Imprisonment up to 7 years and fine",
    status: "active",
    keywords: ["buying child", "prostitution", "unlawful sexual intercourse", "child", "possession"],
    aliases: ["Buying child for prostitution"],
  },

  // ============================================================
  // CHAPTER VI — OFFENCES AFFECTING THE HUMAN BODY (Section 100)
  // ============================================================
  {
    id: "bns-100",
    act_id: "act-bns",
    section_number: "100",
    title: "Culpable homicide",
    official_text:
      "Whoever causes death by doing an act with the intention of causing death, or with the intention of causing such bodily injury as is likely to cause death, or with the knowledge that he is likely by such act to cause death, commits the offence of culpable homicide.",
    simplified_explanation:
      "Culpable homicide is committed when someone causes death by an act done with the intention to kill, or with the intention to cause injury likely to cause death, or with knowledge that the act is likely to cause death.",
    punishment: null,
    status: "active",
    keywords: ["culpable homicide", "death", "intention", "bodily injury", "knowledge", "cause of death"],
    aliases: ["Culpable homicide defined", "Section 300 IPC equivalent"],
  },
];
