'use client';

import React from 'react';
import Link from 'next/link';
import {
  FaArrowLeft,
  FaEnvelope,
  FaLock,
  FaShieldAlt,
  FaTrashAlt,
  FaUserCheck,
} from 'react-icons/fa';
import { LanguageSwitcher, useEcosystemLocale } from './EcosystemLocaleProvider';

interface Props {
  projectName?: string;
  projectSlug?: string;
  brandName?: string;
}

interface PolicyProfile {
  appId: string;
  dataCollected: { en: string[]; fr: string[]; ar: string[] };
  storageAndSecurity: { en: string[]; fr: string[]; ar: string[] };
  deletionSteps: { en: string[]; fr: string[]; ar: string[] };
}

const PROFILES: Record<string, PolicyProfile> = {
  maydi3ch: {
    appId: 'com.taedj.maydi3ch',
    dataCollected: {
      en: [
        'Account Information: Name and email address via Firebase Authentication.',
        'Approximate Location: City / Wilaya explicitly selected by you to display nearby surplus food and donations (no background GPS tracking).',
        'Listing Media & Chat: Product photos on Firebase Cloud Storage and buyer-seller messages on Firestore.',
      ],
      fr: [
        'Informations de compte : Nom et e-mail via Firebase Authentication.',
        'Localisation approximative : Wilaya / Ville sélectionnée par vos soins pour afficher les surplus locaux (aucun suivi GPS en arrière-plan).',
        'Médias & Messagerie : Photos stockées temporairement sur Firebase Storage et messages via Firestore.',
      ],
      ar: [
        'بيانات الحساب: الاسم والبريد الإلكتروني عبر Firebase Authentication.',
        'الموقع التقريبي: الولاية / المدينة التي تحددها لعرض الفائض والتبرعات القريبة (بدون تتبع GPS في الخلفية).',
        'الصور والمحادثات: صور العروض على Firebase Storage والمحادثات الآمنة عبر Firestore.',
      ],
    },
    storageAndSecurity: {
      en: [
        'Zero Ads & Zero Tracking: No third-party ad networks or Advertising IDs (AAID).',
        'Auto-Purge Policy: Listing photos are automatically deleted from Cloud Storage after deal completion.',
        'All traffic is encrypted in transit via TLS/HTTPS.',
      ],
      fr: [
        'Aucune publicité ni traceur : Aucun SDK publicitaire ni collecte d’identifiant AAID.',
        'Suppression automatique : Les photos sont automatiquement purgées après la conclusion de chaque transaction.',
        'Toutes les communications sont chiffrées via TLS/HTTPS.',
      ],
      ar: [
        'خالٍ تماماً من الإعلانات والتتبع: لا يحتوي على أي شبكات إعلانية أو معرفات تتبع.',
        'سياسة الحذف التلقائي: يتم حذف صور السلع تلقائياً بعد إتمام الصفقة أو التبرع.',
        'جميع الاتصالات مشفرة أثناء النقل عبر TLS/HTTPS.',
      ],
    },
    deletionSteps: {
      en: [
        'In-App Deletion: Go to Profile > Security > Delete Account for immediate permanent removal.',
        'Email Request: Write to tidjanizitouni@gmail.com with subject "Delete My Account - Ma Ydi3ch".',
      ],
      fr: [
        'Depuis l’app : Allez dans Profil > Sécurité > Supprimer mon compte pour une suppression immédiate.',
        'Par e-mail : Écrivez à tidjanizitouni@gmail.com avec l’objet « Delete My Account - Ma Ydi3ch ».',
      ],
      ar: [
        'من داخل التطبيق: انتقل إلى الملف الشخصي > الأمان > حذف الحساب للحذف الفوري.',
        'عبر البريد: راسل tidjanizitouni@gmail.com بعنوان "Delete My Account - Ma Ydi3ch".',
      ],
    },
  },
  dentaltid: {
    appId: 'com.taedj.dentaltid',
    dataCollected: {
      en: [
        'Clinic Profile & Licensing: Dentist name, clinic name, phone, province, and license metadata.',
        'Patient & Clinical Records: Stored locally on your clinic PC inside an AES-256 encrypted SQLCipher database.',
        'Optional Cloud Backup & LAN Sync: Encrypted backups if Cloud Sync is enabled by the clinic administrator.',
      ],
      fr: [
        'Profil Clinique & Licence : Nom du praticien, nom du cabinet, téléphone et licence.',
        'Dossiers Patients & Soins : Stockés localement sur le PC du cabinet dans une base SQLCipher chiffrée AES-256.',
        'Sauvegarde Cloud & Sync LAN : Sauvegardes chiffrées uniquement si activées par le cabinet.',
      ],
      ar: [
        'ملف العيادة والترخيص: اسم الطبيب، اسم العيادة، الهاتف، والولاية.',
        'سجلات المرضى والعلاج: تُحفظ محلياً على جهاز العيادة داخل قاعدة بيانات SQLCipher مشفرة بـ AES-256.',
        'النسخ السحابي والمزامنة المحلية: نسخ مشفرة اختيارية في حال تفعيلها من مدير العيادة.',
      ],
    },
    storageAndSecurity: {
      en: [
        'Offline-First Architecture: Patient records remain under the clinic’s physical control.',
        'LAN Team Sync operates strictly within your clinic’s local network via authenticated WebSockets.',
        'No third-party advertising or behavioral tracking.',
      ],
      fr: [
        'Architecture Offline-First : Les dossiers restent sous le contrôle physique du cabinet.',
        'La synchronisation LAN fonctionne strictement sur le réseau local du cabinet.',
        'Aucune publicité tierce ni pistage comportemental.',
      ],
      ar: [
        'بنية تعمل دون إنترنت أولاً: تبقى بيانات المرضى تحت سيطرة العيادة.',
        'تعمل المزامنة المحلية (LAN) حصرياً داخل شبكة العيادة الداخلية.',
        'لا توجد أي إعلانات أو أدوات تتبع خارجية.',
      ],
    },
    deletionSteps: {
      en: [
        'Local data can be wiped directly from Clinic Settings > Backup & Reset.',
        'To delete your cloud license/backup account, email tidjanizitouni@gmail.com with your clinic email.',
      ],
      fr: [
        'Les données locales peuvent être effacées depuis Paramètres > Sauvegarde & Réinitialisation.',
        'Pour supprimer votre compte cloud, écrivez à tidjanizitouni@gmail.com.',
      ],
      ar: [
        'يمكن مسح البيانات المحلية مباشرة من إعدادات العيادة > النسخ الاحتياطي.',
        'لحذف حساب السحابة والترخيص، راسل tidjanizitouni@gmail.com.',
      ],
    },
  },
  smartrad: {
    appId: 'com.taedj.smartrad',
    dataCollected: {
      en: [
        'Deriv OAuth / API Credentials: Authorized via PKCE OAuth and stored exclusively on your local Windows device using OS-level secure storage.',
        'Local Trade Telemetry & Logs: Closed-candle archives, shadow trades, and GALE weights stored locally on your machine.',
        'License Verification: Minimal account/activation status checks.',
      ],
      fr: [
        'Identifiants Deriv OAuth / API : Autorisés via PKCE OAuth et stockés exclusivement sur votre PC via le stockage sécurisé Windows.',
        'Télémétrie Locale : Archives de bougies, trades fantômes et poids GALE enregistrés localement.',
        'Vérification de Licence : Contrôle minimal du statut d’accès.',
      ],
      ar: [
        'بيانات الربط مع Deriv: تتم المصادقة عبر PKCE OAuth وتُحفظ حصرياً على جهازك باستخدام التخزين الآمن للنظام.',
        'سجلات التداول المحلية: أرشيف الشموع والصفقات الافتراضية وأوزان GALE تُحفظ محلياً على جهازك.',
        'التحقق من الترخيص: فحص حالة التفعيل فقط.',
      ],
    },
    storageAndSecurity: {
      en: [
        'SMARTRAD never transmits your Deriv API tokens to third-party servers other than Deriv’s official API.',
        'Risk Notice: Automated trading involves substantial risk of loss; SMARTRAD enforces risk gates but does not guarantee profit.',
        'Zero third-party ads or analytics trackers.',
      ],
      fr: [
        'SMARTRAD ne transmet jamais vos jetons Deriv à des serveurs tiers en dehors de l’API officielle Deriv.',
        'Avertissement : Le trading automatisé comporte des risques de perte ; SMARTRAD impose une discipline sans garantir de gain.',
        'Zéro publicité et zéro traceur tiers.',
      ],
      ar: [
        'لا يرسل SMARTRAD رموز Deriv الخاصة بك إلى أي خادم خارجي سوى واجهة Deriv الرسمية.',
        'تنبيه المخاطر: ينطوي التداول الآلي على مخاطر خسارة؛ يفرض البرنامج ضوابط صارمة دون ضمان للربح.',
        'خالٍ من الإعلانات وأدوات التتبع.',
      ],
    },
    deletionSteps: {
      en: [
        'Revoke Deriv OAuth access anytime in your Deriv Account Security settings and clear local tokens inside SMARTRAD Settings.',
        'For account/license deletion, contact tidjanizitouni@gmail.com.',
      ],
      fr: [
        'Révoquez l’accès OAuth à tout moment dans votre compte Deriv et supprimez les jetons locaux dans les paramètres SMARTRAD.',
        'Pour supprimer votre licence, contactez tidjanizitouni@gmail.com.',
      ],
      ar: [
        'يمكنك إلغاء صلاحية Deriv OAuth في أي وقت من إعدادات أمان Deriv ومسح الرموز محلياً من إعدادات SMARTRAD.',
        'لحذف بيانات الترخيص، تواصل عبر tidjanizitouni@gmail.com.',
      ],
    },
  },
  zta_mechanical: {
    appId: 'com.taedj.zta_mechanical',
    dataCollected: {
      en: [
        'Hardware Identifier (HWID): A SHA-256 machine hash used solely to manage your 30-day free trial and professional license.',
        'Engineering Geometries & VTU Results: CAD/STEP, Gmsh, and CalculiX simulation files remain 100% local on your workstation.',
      ],
      fr: [
        'Identifiant Matériel (HWID) : Empreinte SHA-256 utilisée uniquement pour gérer l’essai de 30 jours et la licence.',
        'Modèles & Résultats VTU : Vos fichiers STEP, Gmsh et CalculiX restent 100% locaux sur votre poste.',
      ],
      ar: [
        'معرف الجهاز (HWID): بصمة مشفرة SHA-256 تُستخدم فقط لإدارة الفترة التجريبية (30 يوماً) والترخيص.',
        'الملفات الهندسية ونتائج VTU: تبقى جميع ملفات STEP وGmsh وCalculiX محلياً بالكامل على جهازك.',
      ],
    },
    storageAndSecurity: {
      en: [
        'No engineering designs or simulation outputs are ever uploaded to external servers.',
        'License verification uses encrypted Firebase Firestore connections.',
      ],
      fr: [
        'Aucune géométrie ni simulation n’est envoyée vers des serveurs externes.',
        'La vérification de licence utilise des connexions chiffrées Firebase Firestore.',
      ],
      ar: [
        'لا يتم رفع أي تصاميم هندسية أو نتائج محاكاة إلى خوادم خارجية.',
        'يتم التحقق من الترخيص عبر اتصالات Firebase Firestore المشفرة.',
      ],
    },
    deletionSteps: {
      en: [
        'Email tidjanizitouni@gmail.com with your HWID or license email to purge your license record within 30 days.',
      ],
      fr: [
        'Écrivez à tidjanizitouni@gmail.com avec votre HWID ou e-mail pour effacer votre dossier de licence sous 30 jours.',
      ],
      ar: [
        'راسل tidjanizitouni@gmail.com مع معرف الجهاز أو البريد الإلكتروني لمسح سجل الترخيص خلال 30 يوماً.',
      ],
    },
  },
  ztap: {
    appId: 'com.ztap.studenttrackerapp',
    dataCollected: {
      en: [
        'Academic Profile: Name, email, role (Professor or Student), and enrolled courses.',
        'Academic Activity: Attendance records (QR check-ins), quiz submissions, marks, and class announcements.',
      ],
      fr: [
        'Profil Académique : Nom, e-mail, rôle (Professeur ou Étudiant) et cours inscrits.',
        'Activité Académique : Présences (QR), quiz, notes et annonces de cours.',
      ],
      ar: [
        'الملف الأكاديمي: الاسم، البريد الإلكتروني، الدور (أستاذ أو طالب)، والدورات المسجلة.',
        'النشاط الأكاديمي: سجلات الحضور (QR)، الاختبارات القصيرة، النقاط، وإعلانات القسم.',
      ],
    },
    storageAndSecurity: {
      en: [
        'Hosted on Google Firebase with role-based access control between professors and students.',
        'Free tier may display non-intrusive banner ads; Pro tier removes all ads.',
        'All data is encrypted in transit via TLS/HTTPS.',
      ],
      fr: [
        'Hébergé sur Google Firebase avec contrôle d’accès par rôle entre professeurs et étudiants.',
        'La version gratuite peut afficher des bannières non intrusives ; la version Pro supprime toute publicité.',
        'Communications chiffrées via TLS/HTTPS.',
      ],
      ar: [
        'مستضاف على Google Firebase مع صلاحيات محددة لكل من الأستاذ والطالب.',
        'قد تعرض النسخة المجانية إعلانات بانر غير مزعجة؛ النسخة الاحترافية خالية تماماً من الإعلانات.',
        'جميع البيانات مشفرة أثناء النقل عبر TLS/HTTPS.',
      ],
    },
    deletionSteps: {
      en: [
        'Delete your account directly inside ZTAP Settings or request deletion via tidjanizitouni@gmail.com.',
      ],
      fr: [
        'Supprimez votre compte directement depuis les paramètres ZTAP ou par e-mail à tidjanizitouni@gmail.com.',
      ],
      ar: [
        'احذف حسابك مباشرة من إعدادات ZTAP أو اطلب الحذف عبر tidjanizitouni@gmail.com.',
      ],
    },
  },
  stepcrolio: {
    appId: 'app.web.stepcrolio',
    dataCollected: {
      en: [
        'Portfolio Content: Information you enter (education, experience, skills, projects) stored local-first in your browser’s IndexedDB (with 10 rotating backups).',
        'Optional Cloud Sync: Only if you sign in with Firebase Auth (Email, Google, or GitHub) to sync across devices via owner-only Firestore rules.',
        'GitHub Publishing Token: Kept strictly in browser memory for the active session—never persisted in localStorage or Firestore.',
      ],
      fr: [
        'Contenu du Portfolio : Vos informations sont stockées localement en priorité dans IndexedDB (avec 10 sauvegardes automatiques).',
        'Sync Cloud Optionnelle : Uniquement si vous vous connectez via Firebase Auth pour synchroniser sur Firestore.',
        'Jeton GitHub : Conservé uniquement en mémoire pendant la session active — jamais stocké dans localStorage ou Firestore.',
      ],
      ar: [
        'محتوى البورتفوليو: يُحفظ محلياً أولاً في IndexedDB بالمتصفح (مع 10 نسخ احتياطية تلقائية).',
        'المزامنة السحابية الاختيارية: فقط عند تسجيل الدخول عبر Firebase Auth للمزامنة عبر Firestore.',
        'رمز GitHub: يُحفظ في الذاكرة المؤقتة للجلسة فقط ولا يُخزن أبداً في localStorage أو قاعدة البيانات.',
      ],
    },
    storageAndSecurity: {
      en: [
        'Generated GitHub Pages sites contain pure HTML/CSS with zero JavaScript and zero embedded secrets.',
        'Zero ads and zero third-party behavioral tracking.',
      ],
      fr: [
        'Les sites générés sur GitHub Pages sont en HTML/CSS pur, sans JavaScript ni secret embarqué.',
        'Aucune publicité et aucun traceur tiers.',
      ],
      ar: [
        'المواقع المنشأة على GitHub Pages هي HTML/CSS صافية بدون جافاسكريبت أو أي مفاتيح سرية.',
        'خالٍ من الإعلانات والتتبع.',
      ],
    },
    deletionSteps: {
      en: [
        'Clear local workspaces anytime in Stepcrolio, revoke the GitHub OAuth grant in GitHub Settings, or email tidjanizitouni@gmail.com to delete cloud sync data.',
      ],
      fr: [
        'Effacez vos espaces locaux dans Stepcrolio, révoquez l’accès OAuth sur GitHub ou contactez tidjanizitouni@gmail.com.',
      ],
      ar: [
        'يمكنك مسح مساحات العمل محلياً داخل Stepcrolio، أو إلغاء صلاحية GitHub من إعداداتك، أو مراسلة tidjanizitouni@gmail.com.',
      ],
    },
  },
  dzcahiera: {
    appId: 'org.taedj.dzcahiera',
    dataCollected: {
      en: [
        'Public Sandbox Usage: Visitors testing the live demo interact only with 100% fictional sample organizations (e.g. fictional university, company, hospital, and public agency) and synthetic BPU/DQE rows.',
        'Institutional / Enterprise Deployments: User accounts, RBAC permissions, procurement dossiers, clauses, attachments, and SHA-256 audit trails reside 100% on the organization’s own server or private intranet.',
        'Legal & Regulatory Disclaimer: DZCAHIERA is an independent drafting and workflow assistance tool by Taedj Dev (not an official government portal or legal advice). Final regulatory verification remains the responsibility of the contracting authority.',
      ],
      fr: [
        'Utilisation Bac à Sable : Les visiteurs testant la démo en ligne interagissent uniquement avec des établissements 100 % fictifs (université, entreprise, hôpital et agence fictifs) et des données synthétiques.',
        'Déploiements Institutionnels : Comptes RBAC, cahiers des charges, clauses, pièces jointes et journaux SHA-256 restent à 100 % sur le serveur ou intranet de l’établissement.',
        'Mention Légale : DZCAHIERA est un outil indépendant d’aide à la rédaction édité par Taedj Dev (non affilié à un organisme officiel). La validation juridique finale incombe à l’organisme contractant.',
      ],
      ar: [
        'النسخة التجريبية العامة: يتفاعل الزوار مع مؤسسات افتراضية بالكامل (جامعة، شركة، مستشفى، ووكالة تجريبية) دون أي بيانات أو جهات حقيقية.',
        'النشر المؤسساتي والخاص: تبقى حسابات الصلاحيات، دفاتر الشروط، البنود، المرفقات، وسجلات التدقيق SHA-256 بنسبة 100% داخل خادم المؤسسة أو شبكتها الداخلية.',
        'تنبيه قانوني: DZCAHIERA أداة برمجية مستقلة للمساعدة في التحرير من تطوير Taedj Dev (ليست بوابة حكومية رسمية ولا استشارة قانونية)، وتبقى المراجعة القانونية النهائية من مسؤولية الجهة المتعاقدة.',
      ],
    },
    storageAndSecurity: {
      en: [
        'Strict Public/Internal Firewall: Confidential administrative estimates never enter public tender document rendering contexts.',
        'Tamper-Evident Archives: Generated .docx/.pdf releases and audit snapshots are hashed with SHA-256 and backed up securely.',
      ],
      fr: [
        'Pare-feu Public/Interne Strict : Les estimations confidentielles n’entrent jamais dans les documents publics.',
        'Archives Infalsifiables : Chaque dossier généré (.docx/.pdf) est scellé par empreinte SHA-256.',
      ],
      ar: [
        'جدار حماية صارم بين البيانات العامة والداخلية: لا تدخل التقديرات الإدارية السرية أبداً في ملفات المناقصة العامة.',
        'أرشفة محمية ببصمة SHA-256: كل ملف Word/PDF مُولّد ومرفقاته موثقة ضد التلاعب.',
      ],
    },
    deletionSteps: {
      en: [
        'On institutional deployments, local administrators manage user deactivation and audit backups via Django Admin or backup scripts. For live sandbox or adaptation inquiries, contact tidjanizitouni@gmail.com.',
      ],
      fr: [
        'Sur les instances privées, l’administrateur local gère les comptes et sauvegardes. Pour la démo ou une adaptation, contactez tidjanizitouni@gmail.com.',
      ],
      ar: [
        'في النسخ المؤسساتية الخاصة يتحكم المدير المحلي بالحسابات والنسخ الاحتياطي. للاستفسار عن النسخة التجريبية أو التكييف راسل tidjanizitouni@gmail.com.',
      ],
    },
  },
};

export default function PrivacyPolicyView({
  projectName = 'Taedj Project',
  projectSlug = 'dentaltid',
  brandName = 'Taedj Dev',
}: Props) {
  const { lang, isRtl } = useEcosystemLocale();
  const key = projectSlug.toLowerCase();
  const profile = PROFILES[key] || PROFILES.dentaltid;

  const ui = {
    en: {
      back: `Back to ${projectName}`,
      badge: 'Official Privacy & Data Safety',
      title: `${projectName} — Privacy Policy`,
      updated: 'Last updated: December 2026',
      intro: `This Privacy Policy explains how ${projectName}, published by ${brandName}, handles your information, local storage, security, and deletion rights.`,
      s1: '1. Information We Collect',
      s2: '2. Security, Storage & Retention',
      s3: '3. Account & Data Deletion',
      s4: '4. Developer Contact',
      contactLines: [
        `Publisher: ${brandName} (Dr. Tidjani Zitouni)`,
        `Application ID: ${profile.appId}`,
        'Email: tidjanizitouni@gmail.com',
      ],
      rights: 'All rights reserved.',
    },
    fr: {
      back: `Retour à ${projectName}`,
      badge: 'Confidentialité & Sécurité des Données',
      title: `${projectName} — Politique de Confidentialité`,
      updated: 'Dernière mise à jour : Décembre 2026',
      intro: `Cette politique explique comment ${projectName}, édité par ${brandName}, traite vos informations, le stockage local, la sécurité et vos droits de suppression.`,
      s1: '1. Informations Collectées',
      s2: '2. Sécurité, Stockage & Rétention',
      s3: '3. Suppression du Compte et des Données',
      s4: '4. Contact Développeur',
      contactLines: [
        `Éditeur : ${brandName} (Dr. Tidjani Zitouni)`,
        `Identifiant : ${profile.appId}`,
        'E-mail : tidjanizitouni@gmail.com',
      ],
      rights: 'Tous droits réservés.',
    },
    ar: {
      back: `العودة إلى ${projectName}`,
      badge: 'سياسة الخصوصية وسلامة البيانات',
      title: `${projectName} — سياسة الخصوصية`,
      updated: 'آخر تحديث: ديسمبر 2026',
      intro: `توضح هذه السياسة كيف يتعامل ${projectName}، المطور من طرف ${brandName}، مع بياناتك والتخزين المحلي والأمان وحقوق الحذف.`,
      s1: '1. المعلومات التي نجمعها',
      s2: '2. الأمان والتخزين والاحتفاظ',
      s3: '3. حذف الحساب والبيانات',
      s4: '4. تواصل المطور',
      contactLines: [
        `الناشر: ${brandName} (د. تيجاني زيتوني)`,
        `معرف التطبيق: ${profile.appId}`,
        'البريد الإلكتروني: tidjanizitouni@gmail.com',
      ],
      rights: 'جميع الحقوق محفوظة.',
    },
  }[lang];

  const blocks = [
    { icon: FaUserCheck, title: ui.s1, items: profile.dataCollected[lang] },
    { icon: FaLock, title: ui.s2, items: profile.storageAndSecurity[lang] },
    { icon: FaTrashAlt, title: ui.s3, items: profile.deletionSteps[lang] },
    { icon: FaEnvelope, title: ui.s4, items: ui.contactLines },
  ];

  return (
    <div
      className={`min-h-screen bg-[#080A0E] text-white selection:bg-emerald-500/30 flex flex-col ${isRtl ? 'font-arabic' : ''}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;600;700;900&display=swap');
        .font-arabic {
          font-family: 'Noto Sans Arabic', sans-serif !important;
        }
      `}</style>

      <header className="fixed top-0 left-0 right-0 z-50 h-20 border-b border-white/10 bg-[#080A0E]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-4 md:px-8">
          <Link
            href={`/projects/${projectSlug}`}
            className="inline-flex items-center gap-3 text-sm md:text-base font-bold text-neutral-300 hover:text-emerald-400 transition-colors"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <FaArrowLeft className={isRtl ? 'rotate-180' : ''} />
            </span>
            <span>{ui.back}</span>
          </Link>
          <LanguageSwitcher compact />
        </div>
      </header>

      <main className="flex-grow mx-auto w-full max-w-5xl px-4 md:px-8 pt-28 pb-20 space-y-8">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0D1117] to-[#080A0E] p-8 md:p-12 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold text-emerald-400">
            <FaShieldAlt />
            <span>{ui.badge}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">{ui.title}</h1>
          <p className="text-xs font-mono text-emerald-400">{ui.updated}</p>
          <p className="text-base md:text-lg text-neutral-300 leading-relaxed">{ui.intro}</p>
        </div>

        <div className="space-y-6">
          {blocks.map((block, idx) => {
            const Icon = block.icon;
            return (
              <section
                key={idx}
                className="rounded-3xl border border-white/10 bg-[#0D1117] p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                    <Icon />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-white">{block.title}</h2>
                </div>
                <ul className="space-y-3">
                  {block.items.map((item, ii) => (
                    <li key={ii} className="flex items-start gap-3 text-sm md:text-base text-neutral-300 leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} {brandName}. {ui.rights}
      </footer>
    </div>
  );
}
