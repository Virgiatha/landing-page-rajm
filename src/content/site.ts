export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  icon: "truck" | "route" | "users" | "wrench";
  title: string;
  description: string;
};

export type Project = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "instagram" | "facebook";
};

export type ContactInfo = {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  officeHours: string;
  mapsUrl: string;
  socials: SocialLink[];
};

export type SiteContent = {
  company: {
    name: string;
    shortName: string;
    tagline: string;
    field: string;
  };
  nav: NavItem[];
  cta: {
    label: string;
    href: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: NavItem;
    secondaryCta: NavItem;
    highlights: string[];
    imageAlt: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    intro: string;
    historyHeading: string;
    history: { year: string; event: string }[];
    visionHeading: string;
    vision: string;
    missionHeading: string;
    mission: string[];
    valuesHeading: string;
    values: { title: string; description: string }[];
  };
  services: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: Service[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: Project[];
  };
  whyUs: {
    eyebrow: string;
    heading: string;
    intro: string;
    reasons: { icon: "shield" | "clock" | "wrench" | "heart" | "badge"; title: string; description: string }[];
    stats: { value: string; label: string }[];
  };
  contactInfo: ContactInfo;
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    form: {
      nameLabel: string;
      companyLabel: string;
      contactLabel: string;
      needLabel: string;
      needOptions: { value: string; label: string }[];
      messageLabel: string;
      submitLabel: string;
      sendingLabel: string;
    };
  };
  footer: {
    description: string;
    navigationHeading: string;
    contactHeading: string;
    copyright: string;
  };
  seo: {
    title: string;
    titleTemplate: string;
    description: string;
    siteName: string;
    locale: string;
    url: string;
    keywords: string[];
  };
};

export const site: SiteContent = {
  company: {
    name: "PT Rian Anugrah Jaya Mandiri",
    shortName: "RAJM",
    tagline: "Jasa Hauling Pertambangan Batu Bara",
    field: "Jasa hauling (pengangkutan) pertambangan batu bara",
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
  cta: {
    label: "Contact Us",
    href: "#contact",
  },
  hero: {
    eyebrow: "PT Rian Anugrah Jaya Mandiri",
    headline: "Hauling Batu Bara yang Aman, Tepat Waktu, dan Andal",
    description:
      "PT Rian Anugrah Jaya Mandiri (RAJM) adalah perusahaan jasa hauling pertambangan batu bara yang beroperasi dari Kabupaten Tanah Laut, Kalimantan Selatan. Kami mengutamakan keselamatan kerja dan ketepatan pengiriman di setiap ritase.",
    primaryCta: { label: "Explore Our Services", href: "#services" },
    secondaryCta: { label: "Contact Us", href: "#contact" },
    highlights: ["Keselamatan kerja", "Ketepatan waktu", "Kesiapan unit"],
    imageAlt:
      "Area operasional tambang batu bara dengan jalan hauling dan lanskap perbukitan yang luas",
  },
  // TODO: konfirmasi dengan perusahaan
  about: {
    eyebrow: "Tentang Kami",
    heading: "Mitra pengangkutan batu bara yang mengutamakan keselamatan dan keandalan",
    intro:
      "PT Rian Anugrah Jaya Mandiri (RAJM) adalah Perseroan Terbatas yang bergerak di bidang jasa hauling (pengangkutan) pertambangan batu bara. Kantor kami berlokasi di Jl. Ahmad Yani, Kabupaten Tanah Laut, Kalimantan Selatan.",
    historyHeading: "Sejarah Singkat",
    history: [
      // TODO: konfirmasi dengan perusahaan
      { year: "[ISI: tahun berdiri]", event: "[ISI: peristiwa awal perusahaan]" },
      { year: "[ISI: tahun]", event: "[ISI: tonggak atau pencapaian]" },
      { year: "[ISI: tahun]", event: "[ISI: tonggak atau pencapaian]" },
    ],
    visionHeading: "Visi",
    vision:
      "Menjadi perusahaan jasa hauling batu bara yang terpercaya, aman, dan berkelanjutan di Kalimantan Selatan.",
    missionHeading: "Misi",
    mission: [
      // TODO: konfirmasi dengan perusahaan
      "Menjalankan operasional hauling yang mengutamakan keselamatan kerja dan target zero incident.",
      "Menjaga ketepatan ritase dan kesiapan unit armada untuk memenuhi kebutuhan pelanggan.",
      "Menumbuhkan profesionalisme, integritas, dan kepedulian terhadap lingkungan sekitar.",
    ],
    valuesHeading: "Nilai-nilai Perusahaan",
    values: [
      // TODO: konfirmasi dengan perusahaan
      { title: "Keselamatan", description: "Keselamatan kerja menjadi prioritas di setiap jalur dan unit." },
      { title: "Integritas", description: "Bekerja jujur, transparan, dan bertanggung jawab kepada semua pihak." },
      { title: "Ketepatan", description: "Menjaga jadwal, tonase, dan kualitas layanan sesuai kesepakatan." },
      { title: "Kepedulian", description: "Menghormati warga sekitar dan menjaga lingkungan area operasional." },
    ],
  },
  // TODO: konfirmasi dengan perusahaan
  services: {
    eyebrow: "Layanan Kami",
    heading: "Solusi pengangkutan batu bara dari pit hingga tujuan",
    intro:
      "Draf layanan awal; mohon konfirmasi ruang lingkup yang tersedia kepada perusahaan.",
    items: [
      // TODO: konfirmasi dengan perusahaan
      {
        icon: "truck",
        title: "Hauling Pit ke ROM/Stockpile",
        description: "Pengangkutan batu bara dari pit ke lokasi ROM atau stockpile dengan ritase yang terjadwal.",
      },
      {
        icon: "route",
        title: "Hauling ROM/Stockpile ke Pelabuhan",
        description: "Pengangkutan batu bara dari ROM atau stockpile menuju pelabuhan atau jetty tujuan.",
      },
      {
        icon: "users",
        title: "Penyediaan Armada dan Operator",
        description: "Penyerahan armada pengangkut beserta operator yang kompeten dan siap operasional.",
      },
    ],
  },
  projects: {
    eyebrow: "Proyek Kami",
    heading: "Proyek yang dapat kami kerjakan",
    intro:
      "Data proyek dan foto asli belum tersedia; kartu di bawah adalah placeholder yang dapat diganti dari file konten.",
    items: [
      {
        title: "[ISI: nama proyek]",
        description: "[ISI: deskripsi proyek]",
        image: "/images/project-placeholder.svg",
        imageAlt: "Foto proyek",
      },
      {
        title: "[ISI: nama proyek]",
        description: "[ISI: deskripsi proyek]",
        image: "/images/project-placeholder.svg",
        imageAlt: "Foto proyek",
      },
    ],
  },
  // TODO: konfirmasi dengan perusahaan
  whyUs: {
    eyebrow: "Mengapa Memilih Kami",
    heading: "Kepercayaan yang dibangun dari kerja yang konsisten",
    intro:
      "Kami menempatkan keselamatan, ketepatan, dan profesionalisme sebagai fondasi layanan hauling.",
    reasons: [
      {
        icon: "shield",
        title: "K3 dan Zero Incident",
        description: "Prosedur keselamatan kerja diterapkan di setiap jalur, unit, dan shift operasional.",
      },
      {
        icon: "clock",
        title: "Ketepatan Rit",
        description: "Jadwal dan jumlah ritase dijaga agar kebutuhan pengiriman pelanggan terpenuhi.",
      },
      {
        icon: "wrench",
        title: "Kesiapan Unit",
        description: "Armada dirawat dan diperiksa agar siap beroperasi dengan risiko ganjalan yang minimal.",
      },
      {
        icon: "heart",
        title: "Tanggung Jawab di Jalan",
        description:
          "Muatan sesuai tonase, ditutup terpal, jalan disiram, dan tenaga kerja lokal dilibatkan.",
      },
      {
        icon: "badge",
        title: "Profesionalisme",
        description: "Operator dan tim bekerja disiplin, komunikatif, dan akuntabel di seluruh proses.",
      },
    ],
    stats: [
      { value: "17 UNIT", label: "Armada" },
      { value: "1000 TON", label: "Tonase" },
      { value: "8 TAHUN", label: "Pengalaman" },
    ],
  },
  contactInfo: {
    email: "[ISI: email perusahaan]",
    phone: "[ISI: nomor telepon]",
    whatsapp: "[ISI: nomor WhatsApp]",
    address: "Jl. Ahmad Yani, Kabupaten Tanah Laut, Kalimantan Selatan",
    officeHours: "[ISI: jam kerja]",
    mapsUrl: "[ISI: tautan Google Maps]",
    socials: [
      { label: "Instagram", href: "[ISI: tautan Instagram]", icon: "instagram" },
      { label: "Facebook", href: "[ISI: tautan Facebook]", icon: "facebook" },
    ],
  },
  contact: {
    eyebrow: "Hubungi Kami",
    heading: "Siap membantu kebutuhan hauling batu bara Anda",
    intro:
      "Kirimkan kebutuhan hauling Anda melalui formulir atau hubungi kami langsung di kontak berikut.",
    form: {
      nameLabel: "Nama",
      companyLabel: "Perusahaan (opsional)",
      contactLabel: "Email atau Telepon",
      needLabel: "Kebutuhan Hauling",
      needOptions: [
        // TODO: konfirmasi dengan perusahaan
        { value: "", label: "Pilih kebutuhan" },
        { value: "pit-rom", label: "Hauling Pit ke ROM/Stockpile" },
        { value: "rom-port", label: "Hauling ROM/Stockpile ke Pelabuhan" },
        { value: "armada-operator", label: "Penyediaan Armada dan Operator" },
        { value: "lainnya", label: "Lainnya" },
      ],
      messageLabel: "Pesan",
      submitLabel: "Kirim Pesan",
      sendingLabel: "Mengirim...",
    },
  },
  footer: {
    description:
      "Perusahaan jasa hauling pertambangan batu bara di Kabupaten Tanah Laut, Kalimantan Selatan.",
    navigationHeading: "Navigasi",
    contactHeading: "Kontak",
    copyright: "PT Rian Anugrah Jaya Mandiri. Hak cipta dilindungi.",
  },
  seo: {
    title: "PT Rian Anugrah Jaya Mandiri — Jasa Hauling Batu Bara",
    titleTemplate: "%s | RAJM",
    description:
      "PT Rian Anugrah Jaya Mandiri (RAJM) adalah perusahaan jasa hauling pertambangan batu bara di Kabupaten Tanah Laut, Kalimantan Selatan.",
    siteName: "PT Rian Anugrah Jaya Mandiri",
    locale: "id_ID",
    url: "[ISI: URL website]",
    keywords: ["hauling batu bara", "jasa hauling", "RAJM", "Tanah Laut", "Kalimantan Selatan"],
  },
};
