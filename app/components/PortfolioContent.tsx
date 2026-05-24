"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import type { ReactNode } from "react";
import { useRef, useState } from "react";

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger, useGSAP);

type PortfolioContentProps = {
  onLogout: () => void;
};

const skills = [
  "Web Development",
  "Mobile Development",
  "UI/UX Design",
  "Decision-Support Systems",
  "Python Data Science",
  "Flutter",
];

const learningFlowSteps = [
  {
    label: "Research",
    description: "Menangkap kebutuhan pengguna dan menemukan arah kreatif yang jelas.",
  },
  {
    label: "Sketch",
    description: "Menyusun konsep visual dan struktur pengalaman sebelum masuk ke kode.",
  },
  {
    label: "Prototype",
    description: "Menguji interaksi awal sehingga alur terasa nyata dan mudah diikuti.",
  },
  {
    label: "Deliver",
    description: "Menerapkan solusi dengan performa, aksesibilitas, dan pesan yang kuat.",
  },
];

const growthMilestones = [
  {
    year: "2021",
    title: "Dasar Visual",
    detail: "Mulai membuat layout digital, poster, dan landing page sederhana.",
  },
  {
    year: "2023",
    title: "Logika & Struktur",
    detail: "Mendalami pemrograman, database, dan proses sistem yang terorganisir.",
  },
  {
    year: "2024",
    title: "Proyek Nyata",
    detail: "Membangun aplikasi web, SPK, dan pengalaman interaktif yang terukur.",
  },
  {
    year: "2026",
    title: "Siap Berkontribusi",
    detail: "Menyiapkan portfolio serta dokumentasi untuk peluang magang dan kerja.",
  },
];

const skillClusters = [
  {
    title: "Experience",
    tags: ["UI/UX", "Prototype", "Motion"],
  },
  {
    title: "Front-end",
    tags: ["React", "Tailwind", "Next.js"],
  },
  {
    title: "Data",
    tags: ["Python", "Model", "Database"],
  },
];

const languageSkills = [
  { label: "Bahasa Indonesia", level: 100 },
  { label: "English", level: 82 },
];

const hobbies = [
  "Singing Music",
  "Playing Basketball",
  "Reading Books",
];

const zodiacInfo = {
  sign: "Taurus",
  traits: "Stabil, tekun, dan fokus pada hasil yang terasa nyata.",
};

const universityInfo = {
  name: "Universitas Pakuan",
  major: "Ilmu Komputer",
  location: "Bogor",
};

const nameWords = ["Muhammad", "Dava", "Kayla", "Kalam", "Perdana"];

const marqueeItems = [
  "Web Development",
  "UI/UX Thinking",
  "GSAP Motion",
  "Data-Based Systems",
  "Mobile Interfaces",
  "Cretivox Endurance Test",
];

const navLinks: Array<[string, string | null]> = [
  ["Homepage", "#beranda"],
  ["About", "#tentang"],
  ["Fierce Gallery", "#gallery"],
  ["Projects", "#proyek"],
  ["Experience Gallery", "#kontak"],
  ["Logout", null],
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com/dvaakyla_",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@dvaakylaa?si=JrAoJieU4ary0RpL",
  },
  {
    name: "Telegram",
    href: "https://t.me/cgtheavenly",
  },
  {
    name: "GitHub",
    href: "https://github.com/davfaa",
  },
  {
    name: "Email",
    href: "mailto:dapakyla18@gmail.com",
  },
];

const socialIcons: Record<string, ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 7.2a2.8 2.8 0 0 0-1.96-2.77C17.7 3.8 12 3.8 12 3.8s-5.7 0-8.04.63A2.8 2.8 0 0 0 2 7.2 28.2 28.2 0 0 0 2 16.8a2.8 2.8 0 0 0 1.96 2.77c2.34.63 8.04.63 8.04.63s5.7 0 8.04-.63A2.8 2.8 0 0 0 22 16.8 28.2 28.2 0 0 0 22 7.2Z" />
      <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" />
    </svg>
  ),
  Telegram: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 12.5l15-5.5-5.5 15-3.5-3.75" />
      <path d="M14.5 12.5L4.5 12.5 18.5 6" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-4.5 1.5-5-2-5-2" />
      <path d="M7 12.5c-1 .5-1.5 0-1.5 0" />
      <path d="M14.5 9.5c0-1.5.5-2.5 1.5-3.5" />
      <path d="M17 19s.5-2.5 2-3.5" />
      <path d="M9 19c0-2.5 1.5-4 3-4" />
      <path d="M18 5.5c-1.5 0-4-1-6-1s-4 1-6 1" />
      <path d="M7 8.5c1-1 2.5-1.5 5-1.5s4 0 5 1.5" />
    </svg>
  ),
  Email: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </svg>
  ),
};

const portraits = [
  {
    src: "/assets/fierce-kanan.jpg",
    title: "Right",
    copy: "Sisi saya untuk melihat detail dari sisi teknis, interaksi, dan ritme pengalaman.",
  },
  {
    src: "/assets/fierce-depan.jpg",
    title: "Front",
    copy: "Sisi paling berani menurut saya untuk tampil jelas dengan pesan, struktur, dan arah visual yang kuat.",
  },
  {
    src: "/assets/fierce-kiri.jpg",
    title: "Left",
    copy: "Sisi dimana saya menyadari peka pada visual, struktur, dan pengalaman pengguna akhir jauh lebih penting.",
  },
];

const collegePhotos = [
  1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13,
  14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
].map((number) => ({
  src: `/assets/exg${number}.jpg`,
  title: `Experience ${number}`,
  caption: `Campus moment ${number}`,
}));

const chunkArray = <T,>(array: T[], size: number): T[][] =>
  array.reduce<T[][]>((result, item, index) => {
    const chunkIndex = Math.floor(index / size);
    if (!result[chunkIndex]) {
      result[chunkIndex] = [];
    }
    result[chunkIndex].push(item);
    return result;
  }, []);

const storyCards = [
  "Hi. Perkenalkan, saya Muhammad Dava Kayla Kalam Perdana, seorang mahasiswa Ilmu Komputer semester 6 yang antusias terhadap inovasi digital dan penyelesaian masalah berbasis teknologi. Selama perjalanan akademis saya, saya telah mendedikasikan waktu untuk mengasah keahlian di berbagai pilar utama teknologi informasi. Fokus saya terletak pada Web dan Mobile Development, di mana saya terbiasa membangun perangkat lunak yang responsif dan efisien. Saya juga memiliki ketertarikan mendalam pada UI/UX Design, dengan prinsip bahwa teknologi terbaik adalah yang mudah dan nyaman digunakan oleh manusia. Lebih dari sekadar membangun antarmuka, saya juga memiliki pemahaman analitis dalam merancang Sistem Pendukung Keputusan (SPK) untuk mengolah data menjadi informasi yang strategis. Saya selalu bersemangat untuk menghadapi tantangan teknis baru dan berkolaborasi dalam menciptakan solusi digital yang berdampak nyata.",
  "Dalam setiap proyek pengembangan yang saya kerjakan, saya meyakini bahwa teknologi harus bertindak sebagai jembatan yang memudahkan manusia, bukan sebaliknya. Oleh karena itu, saya mendedikasikan diri untuk membangun aplikasi web dan antarmuka digital yang tidak hanya mengedepankan estetika visual yang modern dan bersih, tetapi juga interaksi yang responsif di berbagai perangkat. Saya merancang setiap elemen dengan ketelitian pada pemetaan alur pengguna (user flow), memastikan setiap klik, navigasi, dan transisi terasa natural serta logis. Di balik layar, saya mengembangkan sistem berbasis data dan logika komputasi yang mampu mengolah informasi rumit menjadi hasil yang terstruktur. Bagi saya, keunggulan sebuah perangkat lunak terletak pada harmoni antara struktur kode yang rapi, efisien, dan terukur di sisi teknis, dengan hasil akhir yang solutif, intuitif, dan sangat mudah dipahami oleh pengguna akhir tanpa memerlukan kurva pembelajaran yang curam.",
  "Saya terbiasa mengerjakan proyek dari tahap perancangan, implementasi, sampai dokumentasi hasil. Target saya sekarang adalah peluang magang, kolaborasi nyata, dan kontribusi dalam tim software development.",
];

const processCards = [
  {
    title: "Siapa saya?",
    body: "Saya seorang mahasiswa Ilmu Komputer yang memandang front-end sebagai wajah produk. Saya ingin website ini terasa personal, tegas, dan mudah dinavigasi.",
  },
  {
    title: "Nilai saya..",
    body: "Saya percaya desain bukan hanya rapi, tapi juga memberi arah. Setiap elemen harus membantu pengguna memahami konten dan klik dengan percaya diri.",
  },
  {
    title: "Cara saya bekerja?",
    body: "Saya mulai dari riset, wireframe, lalu kode yang responsif. Animasi saya pakai untuk memperkuat alur, bukan sekadar gaya.",
  },
  {
    title: "Kenapa Cretivox?!",
    body: "Karena saya ingin membuat front-end yang benar-benar hidup. Di Cretivox, saya ingin menunjukkan bahwa saya bukan sekadar pembuat layout, tapi pembuat pengalaman.",
  },
];

const journey = [
  {
    year: "2021 - 2022",
    label: "01",
    title: "Independent learning school",
    headline: "Mulai mendalami desain digital dan dasar web",
    body: "Perjalanan saya dimulai dari bangku sekolah menengah kejuruan dengan ketertarikan membuat visual digital seperti poster, pamflet, dan layout sederhana. Dari sana saya mulai mengenal HTML, CSS, dan cara menyusun tampilan agar informasi mudah dibaca.",
    result: "Membentuk kepekaan visual dan ketertarikan pada UI/UX.",
  },
  {
    year: "2023",
    label: "02",
    title: "Universitas Pakuan",
    headline: "Masuk Ilmu Komputer dan memperkuat logika pemrograman",
    body: "Saat memulai kuliah di program studi Ilmu Komputer Universitas Pakuan, fokus saya berkembang dari sebelumnya hanya sekadar membuat tampilan menjadi bisa memahami alur program, struktur data, database, dan cara aplikasi menyelesaikan masalah pengguna.",
    result: "Mulai menghubungkan desain antarmuka dengan logika sistem.",
  },
  {
    year: "2024 - 2025",
    label: "03",
    title: "Projects Akademik & Portfolio",
    headline: "Membangun sistem informasi berbasis web dan mengarah ke UI/UX, SPK, dan data",
    body: "Saya mulai mengerjakan proyek web yang lebih utuh seperti sistem manajemen kos, website e-commerce, dan proyek lainnya dari tugas kuliah maupun program mahasiswa. Fokus saya berlanjut ke pembuatan aplikasi yang tidak hanya tampil baik tetapi juga memiliki proses pengambilan keputusan, visualisasi data, dan presentasi hasil yang jelas.",
    result: "Terbiasa membangun aplikasi web penuh dan menggabungkan UI/UX, logika perhitungan, serta presentasi data.",
  },
  {
    year: "2026 - Recent",
    label: "04",
    title: "Career Preparation",
    headline: "Merapikan portfolio dan siap berkontribusi profesional",
    body: "Saat ini saya sedang merapikan portfolio, dokumentasi proyek, demo, dan studi kasus agar siap digunakan untuk peluang magang atau kolaborasi.",
    result: "Menyiapkan diri untuk bekerja dalam alur pengembangan yang lebih profesional.",
  },
];

const tools = [
  ["Visual Studio Code", "Code Editor"],
  ["React JS", "Framework"],
  ["Tailwind CSS", "Framework"],
  ["Bootstrap", "Framework"],
  ["JavaScript", "Language"],
  ["Node JS", "Runtime"],
  ["GitHub", "Repository"],
  ["Adobe Illustrator", "Design App"],
  ["Canva", "Design App"],
  ["Figma", "Design App"],
];

const projects = [
  {
    title: "Sistem Penunjang Keputusan",
    category: "Decision Support System",
    description:
      "Aplikasi web berbasis Flask untuk membantu pengambilan keputusan multi-kriteria dengan beberapa metode analisis.",
    impact:
      "Mempercepat proses evaluasi favorit dan menjadikan data kompleks lebih mudah dipahami oleh pengguna non-teknis.",
    stack: ["Python", "Flask", "HTML", "CSS"],
  },
  {
    title: "Sistem Manajemen Kost",
    category: "Web App",
    description:
      "Aplikasi web berbasis PHP untuk mengelola data penghuni, admin, pemilik kos, dan informasi operasional kos.",
    impact:
      "Mengurangi waktu input data harian dan memberikan dashboard ringkas untuk monitoring operasional kost.",
    stack: ["PHP", "MySQL", "HTML", "CSS"],
  },
  {
    title: "Website Penjualan Ikan Hias Betta",
    category: "E-Commerce",
    description:
      "Website e-commerce untuk menampilkan dan menjual produk ikan Betta serta perlengkapannya.",
    impact:
      "Menciptakan pengalaman belanja visual yang memudahkan pengguna menemukan produk dan katalog cepat.",
    stack: ["PHP", "MySQL", "Bootstrap", "HTML"],
  },
  {
    title: "Gallery of Hirono",
    category: "Static Website",
    description:
      "Website statis bertema galeri digital untuk menampilkan seri art toys Hirono.",
    impact:
      "Mengubah koleksi visual menjadi storytelling online dengan tata letak yang bersih dan immersive.",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Ticketing App for Music Concerts",
    category: "UI/UX Design",
    description:
      "Desain aplikasi mobile untuk pengalaman pencarian, pemilihan, dan pembelian tiket konser musik.",
    impact:
      "Meningkatkan kejelasan alur pembelian tiket dengan antarmuka yang cepat dan fokus pada konversi.",
    stack: ["Figma", "Prototype", "UX Flow"],
  },
  {
    title: "Pengolahan Citra Digital",
    category: "Image Processing",
    description:
      "Aplikasi interaktif berbasis Python untuk mengunggah gambar dan menerapkan parameter pengolahan citra secara langsung.",
    impact:
      "Memberi pengguna kontrol visual untuk eksperimen langsung, sehingga pembelajaran teknik citra jadi lebih intuitif.",
    stack: ["Python", "Streamlit", "HTML", "CSS"],
  },
];

const galleryPages = chunkArray(collegePhotos, 8);

const experienceTileClasses = [
  "experience-tile-feature",
  "experience-tile-portrait",
  "experience-tile-landscape",
  "experience-tile-landscape",
  "experience-tile-portrait",
  "experience-tile-portrait",
  "experience-tile-landscape",
  "experience-tile-portrait",
];

export default function PortfolioContent({ onLogout }: PortfolioContentProps) {
  const rootRef = useRef<HTMLElement>(null);
  const gallerySectionRef = useRef<HTMLElement>(null);
  const galleryTrackRef = useRef<HTMLDivElement>(null);
  const [galleryPage, setGalleryPage] = useState(0);

  useGSAP(
    () => {
      gsap.set(".scroll-progress", { scaleX: 0, transformOrigin: "left" });

      gsap.to(".scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
        },
      });

      gsap.to(".marquee-track", {
        xPercent: -50,
        duration: 24,
        ease: "none",
        repeat: -1,
      });

      gsap.to(".ambient-float", {
        y: -12,
        rotate: 0.8,
        duration: 3.2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: {
          each: 0.22,
          from: "random",
        },
      });

      gsap.set([".hero-reveal", ".hero-word"], {
        opacity: 1,
        visibility: "visible",
      });

      gsap.fromTo(
        ".hero-reveal",
        {
          y: 44,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          clearProps: "opacity,visibility",
          stagger: 0.1,
        },
      );

      gsap.fromTo(
        ".hero-word",
        {
          yPercent: 120,
          rotateX: -70,
          opacity: 0,
        },
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
          clearProps: "opacity,visibility",
          stagger: 0.08,
        },
      );

      gsap.to(".hero-copy", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: "#beranda",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".hero-panel", {
        yPercent: 10,
        rotate: -2,
        ease: "none",
        scrollTrigger: {
          trigger: "#beranda",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.from(".skill-pill", {
        y: 18,
        opacity: 0,
        delay: 0.35,
        duration: 0.7,
        ease: "power2.out",
        stagger: 0.06,
      });

      gsap.to(".gsap-dot", {
        y: -10,
        scale: 1.25,
        duration: 0.9,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.14,
      });

      gsap.to(".motion-orbit", {
        rotate: 360,
        transformOrigin: "50% 50%",
        duration: 18,
        ease: "none",
        repeat: -1,
      });

      /* Additional section-specific interactive animations */
      gsap.to(".about-float-cards .spotlight-card", {
        y: -8,
        rotate: 0.4,
        duration: 3.2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.12,
      });

      gsap.fromTo(
        ".process-grid .spotlight-card",
        { y: 18, opacity: 0, rotationX: 6 },
        {
          y: 0,
          opacity: 1,
          rotationX: 0,
          duration: 0.9,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".process-grid",
            start: "top 90%",
            end: "top 60%",
            scrub: 0.5,
          },
        },
      );
        gsap.fromTo(
          ".process-flow .flow-step",
          { y: 18, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: ".process-grid",
              start: "top 88%",
              end: "top 60%",
              scrub: 0.6,
            },
          },
        );

      gsap.fromTo(
        ".about-info-card",
        { y: 16, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.14,
          scrollTrigger: {
            trigger: ".about-info-card",
            start: "top 90%",
            end: "top 65%",
            scrub: 0.5,
          },
        },
      );

      gsap.to(".learning-flow-dot", {
        y: (i) => [-12, 8, -6, 12][i % 4],
        x: (i) => [8, -6, 10, -8][i % 4],
        scale: 1.4,
        opacity: 0.8,
        duration: 2.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.18,
      });

      gsap.to(".growth-node circle", {
        r: 3,
        opacity: 0.8,
        duration: 1.8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.22,
      });

      gsap.to(".particle-orb", {
        scale: (i) => [1.2, 0.9, 1.1, 0.95][i % 4],
        opacity: (i) => [0.9, 0.6, 0.8, 0.7][i % 4],
        duration: 1.6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.14,
      });

      gsap.to(".journey-node", {
        scale: 1.18,
        duration: 1.1,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.18,
      });

      gsap.fromTo(
        ".tools-icon",
        { scale: 0.9, opacity: 0.6 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: "elastic.out(1,0.5)",
          stagger: { each: 0.06, from: "random" },
        },
      );

      gsap.fromTo(
        ".project-3d",
        { y: 26, rotationX: 4, opacity: 0.86 },
        {
          y: 0,
          rotationX: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".project-3d",
            start: "top 92%",
            end: "top 66%",
            scrub: 0.6,
          },
        },
      );

      gsap.to(".motion-node", {
        y: -12,
        scale: 1.18,
        duration: 1.15,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.18,
      });

      gsap.to(".timeline-fill", {
        scaleX: 1,
        transformOrigin: "left",
        duration: 2.7,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.22,
      });

      gsap.to(".path-runner", {
        motionPath: {
          path: ".motion-path",
          align: ".motion-path",
          alignOrigin: [0.5, 0.5],
        },
        duration: 5,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
      });

      const gallerySection = gallerySectionRef.current;
      const galleryTrack = galleryTrackRef.current;

      if (gallerySection && galleryTrack) {
        gsap.to(galleryTrack, {
          x: () =>
            -Math.max(galleryTrack.scrollWidth - gallerySection.offsetWidth, 0),
          ease: "none",
          scrollTrigger: {
            trigger: gallerySection,
            start: "top top",
            end: () =>
              `+=${Math.max(
                galleryTrack.scrollWidth - gallerySection.offsetWidth,
                720,
              )}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.fromTo(
          ".portrait-card",
          {
            scale: 0.92,
            opacity: 0.42,
            y: 36,
          },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            ease: "none",
            stagger: 0.14,
            scrollTrigger: {
              trigger: gallerySection,
              start: "top 74%",
              end: "top 18%",
              scrub: 0.7,
            },
          },
        );
      }

      gsap.utils.toArray<HTMLElement>(".section-reveal").forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 42,
            opacity: 0.18,
          },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 92%",
              end: "top 55%",
              scrub: 0.7,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".stagger-item").forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 34,
            opacity: 0.2,
            scale: 0.98,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 94%",
              end: "top 66%",
              scrub: 0.55,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".drift-on-scroll").forEach((element) => {
        gsap.to(element, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      const spotlightCleanups = gsap
        .utils.toArray<HTMLElement>(".spotlight-card")
        .map((card) => {
          const handlePointerMove = (event: PointerEvent) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
            card.style.setProperty("--my", `${event.clientY - rect.top}px`);
          };

          card.addEventListener("pointermove", handlePointerMove);

          return () => {
            card.removeEventListener("pointermove", handlePointerMove);
          };
        });

      const magneticItems = gsap.utils.toArray<HTMLElement>(".magnetic");
      const magneticCleanups = magneticItems.map((item) => {
        const handlePointerMove = (event: PointerEvent) => {
          const rect = item.getBoundingClientRect();
          const x = event.clientX - rect.left - rect.width / 2;
          const y = event.clientY - rect.top - rect.height / 2;

          gsap.to(item, {
            x: x * 0.22,
            y: y * 0.28,
            duration: 0.35,
            ease: "power3.out",
          });
        };

        const handlePointerLeave = () => {
          gsap.to(item, {
            x: 0,
            y: 0,
            duration: 0.55,
            ease: "elastic.out(1, 0.45)",
          });
        };

        item.addEventListener("pointermove", handlePointerMove);
        item.addEventListener("pointerleave", handlePointerLeave);

        return () => {
          item.removeEventListener("pointermove", handlePointerMove);
          item.removeEventListener("pointerleave", handlePointerLeave);
        };
      });

      const pointerGlow = document.querySelector<HTMLElement>(".pointer-glow");
      const handleWindowPointerMove = (event: PointerEvent) => {
        if (!pointerGlow) {
          return;
        }

        gsap.to(pointerGlow, {
          x: event.clientX,
          y: event.clientY,
          duration: 0.55,
          ease: "power3.out",
        });
      };

      window.addEventListener("pointermove", handleWindowPointerMove);

      return () => {
        spotlightCleanups.forEach((cleanup) => cleanup());
        magneticCleanups.forEach((cleanup) => cleanup());
        window.removeEventListener("pointermove", handleWindowPointerMove);
      };
    },
    { scope: rootRef },
  );

  return (
    <main
      ref={rootRef}
      className="min-h-screen overflow-hidden bg-[#111111] text-white"
    >
      <div className="scroll-progress fixed left-0 top-0 z-50 h-1 w-full bg-[#7c3aed]" />
      <div className="pointer-glow pointer-events-none fixed left-0 top-0 z-40 hidden h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c3aed]/10 blur-2xl lg:block" />

      <section
        id="beranda"
        className="relative flex min-h-screen items-center px-5 py-8 sm:px-8 lg:px-12"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(124,58,237,0.12),transparent_30%),radial-gradient(circle_at_82%_20%,rgba(244,239,232,0.08),transparent_28%),linear-gradient(135deg,#111111_0%,#1b1a19_48%,#151515_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111111] to-transparent" />

        <nav className="absolute left-5 right-5 top-6 z-20 flex items-center justify-between sm:left-8 sm:right-8 lg:left-12 lg:right-12">
          <div className="rounded-2xl border border-white/20 bg-[#f3efff] px-3 py-2 shadow-2xl shadow-black/25">
            <Image
              src="/assets/logo-cretivox.png"
              alt="Cretivox"
              width={134}
              height={40}
              priority
              className="h-auto w-28 object-contain"
            />
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            {navLinks
              .filter(([, href]) => href && href !== "#beranda")
              .map(([label, href]) => (
                <a
                  key={label}
                  href={href ?? undefined}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white/80 backdrop-blur-xl transition hover:border-[#7c3aed]/70 hover:text-white"
                >
                  {label}
                </a>
              ))}
            <button
              type="button"
              onClick={onLogout}
              className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white/80 backdrop-blur-xl transition hover:border-[#7c3aed]/70 hover:text-white"
            >
              Logout
            </button>
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-10 pt-20 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="hero-copy">
            <p className="hero-reveal text-sm font-bold uppercase tracking-[0.32em] text-[#7c3aed]">
              Available for internship opportunities
            </p>
            <h1 className="mt-5 flex max-w-5xl flex-wrap gap-x-4 gap-y-1 text-5xl font-black leading-[0.9] text-balance sm:text-7xl lg:text-8xl">
              {nameWords.map((word) => (
                <span key={word} className="block overflow-hidden pb-2">
                  <span className="hero-word block">{word}</span>
                </span>
              ))}
            </h1>
            <p className="hero-reveal mt-7 max-w-2xl text-lg leading-8 text-white/72 sm:text-xl">
              Computer Science student who builds front-end as a living
              experience — not just a clean layout. Saya merancang antarmuka yang
              bergerak, terarah, dan mudah dimengerti.
            </p>
            <p className="hero-reveal mt-5 max-w-2xl text-lg leading-8 text-white/72 sm:text-xl">
              Front-end bagi saya adalah wajah produk. Di sini saya menunjukkan
              bagaimana saya merancang, mengkode, dan membuat satu halaman
              personal yang bukan sekadar portofolio, tapi cerita yang engaging.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {[
                "Design",
                "Animation",
                "Accessibility",
                "Performance",
              ].map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/82"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="hero-reveal mt-8 flex flex-wrap gap-3">
              <a
                href="#terhubung"
                className="magnetic rounded-full bg-[#7c3aed] px-5 py-3 text-sm font-black uppercase tracking-[0.14em] text-[#151515] transition hover:bg-[#f3efff]"
              >
                Hubungi Saya
              </a>
              <a
                href="#proyek"
                className="magnetic rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white/82 backdrop-blur-xl transition hover:border-[#7c3aed]/70 hover:text-white"
              >
                Lihat Proyek
              </a>
            </div>
          </div>

          <div className="hero-panel hero-reveal spotlight-card relative min-h-[520px] overflow-hidden rounded-[1.75rem] border border-white/14 bg-[#151515]/80 p-5 backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-[#7c3aed]/30">
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(124,58,237,0.18),transparent_32%),radial-gradient(circle_at_72%_22%,rgba(243,239,255,0.14),transparent_30%)]" />
            <div className="relative flex items-start justify-between gap-5 border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.3em] text-[#9f7aea]">
                  GSAP Motion Lab
                </p>
                <h2 className="mt-3 text-3xl font-black leading-none text-white">
                  Interactive front-end rhythm
                </h2>
              </div>
              <a
                href="https://gsap.com/"
                target="_blank"
                rel="noreferrer"
                className="magnetic shrink-0 rounded-full bg-[#f3efff] px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-[#151515] transition hover:bg-white"
              >
                GSAP
              </a>
            </div>

            <div className="relative mt-7 aspect-square max-h-[320px] w-full">
              <svg
                viewBox="0 0 360 360"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="motionLine" x1="52" y1="70" x2="300" y2="286" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#f3efff" stopOpacity="0.92" />
                    <stop offset="1" stopColor="#7c3aed" stopOpacity="0.92" />
                  </linearGradient>
                </defs>
                <circle cx="180" cy="180" r="132" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <circle className="motion-orbit" cx="180" cy="180" r="96" fill="none" stroke="rgba(124,58,237,0.38)" strokeWidth="2" strokeDasharray="10 14" />
                <path
                  className="motion-path"
                  d="M58 220 C108 62 218 52 300 148 C230 176 254 306 104 286 C72 282 62 252 58 220Z"
                  fill="none"
                  stroke="url(#motionLine)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle className="path-runner" cx="58" cy="220" r="9" fill="#f3efff" />
              </svg>

              <span className="motion-node absolute left-[18%] top-[24%] flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm font-black text-white shadow-[0_0_44px_rgba(124,58,237,0.32)]">
                UI
              </span>
              <span className="motion-node absolute right-[15%] top-[30%] flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#7c3aed] text-sm font-black text-[#151515] shadow-[0_0_48px_rgba(124,58,237,0.42)]">
                UX
              </span>
              <span className="motion-node absolute bottom-[17%] left-[29%] flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-[#f3efff] text-sm font-black text-[#151515] shadow-[0_0_54px_rgba(243,239,255,0.22)]">
                Code
              </span>
            </div>

            <div className="relative mt-7 grid gap-4 border-t border-white/10 pt-5">
              {[
                ["Design intent", "86%"],
                ["Animation flow", "92%"],
                ["Performance feel", "78%"],
              ].map(([label, width]) => (
                <div key={label}>
                  <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em] text-white/58">
                    <span>{label}</span>
                    <span>{width}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <span
                      className="timeline-fill block h-full origin-left scale-x-0 rounded-full bg-[#7c3aed]"
                      style={{ width }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="relative mt-6 flex flex-wrap gap-2">
              {skills.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className="skill-pill rounded-full border border-white/14 bg-white/[0.08] px-3 py-2 text-xs font-semibold text-white/82"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <a
          href="#tentang"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex -translate-y-0 flex-col items-center gap-2 text-white/60 hover:text-white"
          aria-label="Scroll down"
        >
          <span className="text-sm">Scroll</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="h-6 w-6 animate-bounce"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14" />
            <path d="M19 12l-7 7-7-7" />
          </svg>
        </a>
      </section>

      <section className="relative overflow-hidden border-y border-black/10 bg-[#f3efff] py-5 text-[#151515]">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="text-3xl font-black uppercase tracking-[0.12em] sm:text-5xl"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section
        id="tentang"
        className="relative bg-[#111111] px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="section-reveal max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#7c3aed]">
              About Me
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">
              I build from flow, code, and impact.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/66">
              Saya bukan cuma tukang koding. Saya membuat website yang
              nampak profesional, terasa interaktif, dan punya kejelasan bagi
              pengunjung dari scroll pertama.
            </p>

            <div className="mt-8 max-w-xl rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7c3aed]">Learning Flow</p>
                  <p className="mt-3 max-w-2xl text-sm text-white/70">
                    Alur belajar saya terhubung: dari riset awal, ke prototipe interaktif, lalu ke implementasi yang jelas dan berguna.
                  </p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
                  4 measurable stages
                </span>
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
                <svg viewBox="0 0 280 240" className="h-44 w-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#f3efff" stopOpacity="0.7" />
                    </linearGradient>
                  </defs>
                  <circle cx="70" cy="60" r="24" fill="none" stroke="rgba(124,58,237,0.3)" strokeWidth="2" />
                  <circle cx="210" cy="60" r="24" fill="none" stroke="rgba(124,58,237,0.3)" strokeWidth="2" />
                  <circle cx="70" cy="180" r="24" fill="none" stroke="rgba(124,58,237,0.3)" strokeWidth="2" />
                  <circle cx="210" cy="180" r="24" fill="none" stroke="rgba(124,58,237,0.3)" strokeWidth="2" />
                  <line x1="90" y1="60" x2="190" y2="60" stroke="url(#flowGrad)" strokeWidth="2.5" opacity="1" />
                  <line x1="70" y1="84" x2="70" y2="156" stroke="url(#flowGrad)" strokeWidth="2.5" opacity="1" />
                  <line x1="210" y1="84" x2="210" y2="156" stroke="url(#flowGrad)" strokeWidth="2.5" opacity="1" />
                  <line x1="90" y1="180" x2="190" y2="180" stroke="url(#flowGrad)" strokeWidth="2.5" opacity="1" />
                  <circle className="learning-flow-dot" cx="70" cy="60" r="8" fill="#7c3aed" opacity="1" />
                  <circle className="learning-flow-dot" cx="210" cy="60" r="8" fill="#7c3aed" opacity="1" />
                  <circle className="learning-flow-dot" cx="70" cy="180" r="8" fill="#7c3aed" opacity="1" />
                  <circle className="learning-flow-dot" cx="210" cy="180" r="8" fill="#7c3aed" opacity="1" />
                  <text x="70" y="65" textAnchor="middle" fontSize="8" fill="#f3efff" fontWeight="700">Research</text>
                  <text x="210" y="65" textAnchor="middle" fontSize="8" fill="#f3efff" fontWeight="700">Sketch</text>
                  <text x="70" y="185" textAnchor="middle" fontSize="8" fill="#f3efff" fontWeight="700">Prototype</text>
                  <text x="210" y="185" textAnchor="middle" fontSize="8" fill="#f3efff" fontWeight="700">Deliver</text>
                </svg>

                <div className="grid gap-3">
                  {learningFlowSteps.map((step) => (
                    <div
                      key={step.label}
                      className="rounded-2xl border border-white/10 bg-[#111111]/75 p-4"
                    >
                      <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#7c3aed]">
                        {step.label}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-white/70">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="about-info-card rounded-2xl border border-white/10 bg-[#111111]/75 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#7c3aed]/20">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7c3aed]">Identity</p>
                    <h3 className="mt-2 text-xl font-black text-white">{universityInfo.name}</h3>
                    <p className="mt-2 text-sm text-white/70">{universityInfo.major} • {universityInfo.location}</p>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-[#7c3aed]/12 p-2">
                    <Image
                      src="/assets/unpak.jpg"
                      alt="Logo Universitas Pakuan"
                      width={56}
                      height={56}
                      className="h-full w-full rounded-3xl object-contain"
                      priority
                    />
                  </div>
                </div>

                <div className="mt-5 space-y-3 text-sm text-white/70"> 
                  <p> 
                    Zodiac saya adalah <span className="font-semibold text-white">{zodiacInfo.sign}</span>, yang membantu saya tetap tenang dan konsisten saat menyusun proyek. 
                  </p> 
                  <p>{zodiacInfo.traits}</p> 
                </div> 
              </div> 

              <div className="about-info-card rounded-2xl border border-white/10 bg-[#111111]/75 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#7c3aed]/20">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7c3aed]">Language & Hobi</p>
                <div className="mt-4 space-y-4"> 
                  {languageSkills.map((lang) => ( 
                    <div key={lang.label}> 
                      <div className="flex items-center justify-between text-sm text-white/80"> 
                        <span>{lang.label}</span> 
                        <span>{lang.level}%</span> 
                      </div> 
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10"> 
                        <span 
                          className="block h-full rounded-full bg-[#7c3aed]" 
                          style={{ width: `${lang.level}%` }} 
                        /> 
                      </div> 
                    </div> 
                  ))} 
                </div> 

                <div className="mt-5"> 
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7c3aed]">Hobi</p> 
                  <div className="mt-3 flex flex-wrap gap-2"> 
                    {hobbies.map((hobby) => ( 
                      <span 
                        key={hobby} 
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75" 
                      > 
                        {hobby} 
                      </span> 
                    ))} 
                  </div> 
                </div> 
              </div> 
            </div>
          </div>

          <div className="stagger-group about-float-cards grid gap-4">
            {storyCards.map((story) => (
              <p
                key={story}
                className="stagger-item spotlight-card rounded-[1.5rem] border border-white/12 bg-white/[0.07] p-6 text-lg leading-8 text-white/72 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#7c3aed]/20"
              >
                {story}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-[#1a1a1a] px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="section-reveal max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#7c3aed]">
              My Process
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">
              How do I create experiences that feel alive?
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/66">
              Saya membangun dengan prinsip: setiap desain harus punya tujuan,
              setiap animasi harus membantu alur, dan setiap halaman harus
              mengundang pengunjung untuk terus scroll.
            </p>
          </div>

          <div className="mt-12 process-grid grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {processCards.map((process) => (
              <article
                key={process.title}
                className="spotlight-card rounded-[1.5rem] border border-white/12 bg-white/[0.05] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#7c3aed]/20"
              >
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#7c3aed]">
                  {process.title}
                </p>
                <p className="mt-4 text-base leading-7 text-white/72">
                  {process.body}
                </p>
              </article>
            ))}
          </div>

          <div className="process-flow mt-8 rounded-lg bg-white/[0.02] p-4">
            <p className="text-sm font-semibold text-white/60">Experience Flow</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-between">
              {[
                ["Research", "Understand users & constraints"],
                ["Prototype", "Quick interactive mockups"],
                ["Build", "Implement accessible, performant code"],
                ["Iterate", "Measure, refine, repeat"],
              ].map(([step, desc], i) => (
                <div key={step} className="flow-step flex items-start gap-3 rounded-lg bg-white/[0.03] p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#7c3aed]/10 text-[#7c3aed] font-black">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{step}</p>
                    <p className="mt-1 text-xs text-white/64">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="gallery"
        ref={gallerySectionRef}
        className="relative min-h-screen overflow-hidden bg-[#f3efff] py-16 text-[#151515]"
      >
        <div className="mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-7xl flex-col justify-center px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.28em]">
              Fierce Gallery
            </p>
            <h2 className="mt-3 text-4xl font-black leading-tight sm:text-6xl">
              Three frames, one message: stay sharp and keep moving.
            </h2>
          </div>

          <div
            ref={galleryTrackRef}
            className="flex w-max gap-5 pr-5 sm:gap-8 sm:pr-8 lg:pr-12"
          >
            {portraits.map((portrait, index) => (
              <article
                key={portrait.src}
                className="portrait-card w-[78vw] max-w-[390px] shrink-0 overflow-hidden rounded-[1.75rem] border border-black/10 bg-[#151515] text-white shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_80px_-28px_rgba(124,58,237,0.45)] sm:w-[44vw] lg:w-[31vw]"
              >
                <div className="relative aspect-[9/16]">
                  <Image
                    src={portrait.src}
                    alt={`Fierce portrait ${portrait.title}`}
                    fill
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 44vw, 78vw"
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-2xl font-black">{portrait.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/68">
                    {portrait.copy}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-[#171717] px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="section-reveal max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#7c3aed]">
              Career Journey
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">
              Evolving from pixels to code, from ideas to impact.
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/66">
              Perjalanan saya berkembang dari visual digital, lalu masuk ke
              pengembangan web, sistem informasi, UI/UX, sampai aplikasi
              berbasis data.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7c3aed]">Growth Timeline</p>
                  <p className="mt-3 max-w-2xl text-sm text-white/70">
                    Perjalanan saya bukan sekadar visual. Setiap tahun adalah lapisan kemampuan baru yang menjadi pondasi kontribusi nyata.
                  </p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
                  clear milestones
                </span>
              </div>

              <svg viewBox="0 0 320 92" className="mt-4 h-24 w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="growthGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.6" />
                    <stop offset="50%" stopColor="#7c3aed" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#f3efff" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                <line x1="20" y1="44" x2="300" y2="44" stroke="url(#growthGrad)" strokeWidth="3" opacity="0.95" />
                {growthMilestones.map((item, index) => {
                  const x = 20 + index * 90;
                  return (
                    <g key={item.year} className="growth-node">
                      <circle cx={x} cy="44" r="6" fill="#7c3aed" opacity="0.85" />
                      <text x={x} y="28" textAnchor="middle" fontSize="9" fill="#f3efff" fontWeight="700">
                        {item.year}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {growthMilestones.map((item) => (
                  <div
                    key={item.year}
                    className="rounded-2xl border border-white/10 bg-[#111111]/75 p-4"
                  >
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#7c3aed]">
                      {item.year}
                    </p>
                    <p className="mt-2 text-base font-black text-white">
                      {item.title}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-white/70">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="stagger-group mt-12 grid gap-5">
            {journey.map((item) => (
              <article
                key={item.label}
                className="stagger-item spotlight-card grid gap-5 rounded-[1.5rem] border border-white/12 bg-white/[0.065] p-6 backdrop-blur-xl lg:grid-cols-[0.28fr_0.72fr] project-3d"
              >
                <div>
                  <span className="journey-node gsap-dot inline-block h-4 w-4 rounded-full bg-[#7c3aed] mr-3" aria-hidden="true" />
                  <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#7c3aed]">
                    {item.year}
                  </p>
                  <p className="mt-4 text-5xl font-black text-white/16">
                    {item.label}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/48">
                    {item.title}
                  </p>
                  <h3 className="mt-2 text-2xl font-black text-white">
                    {item.headline}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-white/68">
                    {item.body}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-[#7c3aed]">
                    Hasil tahap ini: {item.result}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-[#111111] px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="section-reveal">
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#7c3aed]">
              Tools
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">
              Frequently used tools
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/66">
              Beberapa tools dan teknologi yang biasa saya gunakan untuk
              membuat website, sistem, dan desain antarmuka.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7c3aed]">Skill Particles</p>
                  <p className="mt-3 max-w-2xl text-sm text-white/70">
                    Tool dan kemampuan saya tidak berdiri sendiri. Mereka bergerak bersama, membentuk koneksi yang mendukung solusi nyata.
                  </p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
                  connection capability
                </span>
              </div>

              <svg viewBox="0 0 240 180" className="mt-4 h-36 w-full" aria-hidden="true">
                <defs>
                  <radialGradient id="particleGrad" cx="30%" cy="30%">
                    <stop offset="0%" stopColor="#f3efff" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.5" />
                  </radialGradient>
                </defs>
                <circle className="particle-orb" cx="120" cy="90" r="14" fill="url(#particleGrad)" opacity="0.92" />
                <circle className="particle-orb" cx="60" cy="40" r="8" fill="url(#particleGrad)" opacity="0.8" />
                <circle className="particle-orb" cx="180" cy="50" r="8" fill="url(#particleGrad)" opacity="0.75" />
                <circle className="particle-orb" cx="80" cy="140" r="7" fill="url(#particleGrad)" opacity="0.8" />
                <circle className="particle-orb" cx="180" cy="130" r="6" fill="url(#particleGrad)" opacity="0.7" />
                <line x1="120" y1="90" x2="60" y2="40" stroke="rgba(124,58,237,0.35)" strokeWidth="1.5" />
                <line x1="120" y1="90" x2="180" y2="50" stroke="rgba(124,58,237,0.35)" strokeWidth="1.5" />
                <line x1="120" y1="90" x2="80" y2="140" stroke="rgba(124,58,237,0.35)" strokeWidth="1.5" />
                <line x1="120" y1="90" x2="180" y2="130" stroke="rgba(124,58,237,0.35)" strokeWidth="1.5" />
                <text x="120" y="96" textAnchor="middle" fontSize="10" fill="#151515" fontWeight="700">
                  Core
                </text>
              </svg>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {skillClusters.map((cluster) => (
                  <div
                    key={cluster.title}
                    className="rounded-2xl border border-white/10 bg-[#111111]/75 p-4"
                  >
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#7c3aed]">
                      {cluster.title}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {cluster.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/[0.05] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="stagger-group grid grid-cols-2 gap-3 sm:grid-cols-3">
            {tools.map(([name, type]) => (
              <div
                key={name}
                className="stagger-item spotlight-card rounded-[1.25rem] border border-white/12 bg-white/[0.07] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#7c3aed]/20"
              >
                <div className="flex items-center">
                  <span className="tools-icon inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-[#7c3aed] font-black mr-3">
                    {name[0]}
                  </span>
                  <div>
                    <p className="text-base font-black text-white">{name}</p>
                    <p className="mt-2 text-sm text-white/52">{type}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="proyek"
        className="relative bg-[#f3efff] px-5 py-24 text-[#151515] sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="section-reveal max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.28em]">
              Projects
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">
              Some evidence of how I build and solve problems.
            </h2>
          </div>

          <div className="stagger-group mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="stagger-item spotlight-card flex min-h-[300px] flex-col justify-between rounded-[1.5rem] border border-black/10 bg-[#151515] p-6 text-white shadow-2xl shadow-black/15 transition duration-300 hover:-translate-y-1 hover:border-[#7c3aed]/20 hover:shadow-[0_24px_80px_-30px_rgba(124,58,237,0.35)] project-3d"
              >
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#7c3aed]">
                    {project.category}
                  </p>
                  <h3 className="mt-4 text-2xl font-black">{project.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/66">
                    {project.description}
                  </p>
                  {project.impact ? (
                    <p className="mt-4 text-sm leading-6 text-[#d8d1ff]">
                      Impact: {project.impact}
                    </p>
                  ) : null}
                </div>
                <div className="mt-8 flex flex-wrap gap-2">
                  {project.stack.map((stack) => (
                    <span
                      key={stack}
                      className="rounded-full border border-white/12 bg-white/[0.08] px-3 py-1.5 text-xs font-semibold text-white/78"
                    >
                      {stack}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="kontak"
        className="relative bg-[#111111] px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="section-reveal max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#7c3aed]">
              Experience Gallery
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">
              A snippet of my college experience during my studies.
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/66">
              Koleksi foto ini menggambarkan kegiatan-kegiatan berdampak pada kuliah saya.
            </p>
          </div>

          <div className="experience-gallery-grid mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {(galleryPages[galleryPage] ?? []).map((photo, index) => (
              <figure
                key={photo.title}
                aria-label={photo.title}
                className={`experience-tile group stagger-item relative overflow-hidden rounded-2xl bg-cover bg-center bg-no-repeat shadow-2xl shadow-black/20 ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:ring-[#7c3aed]/45 ${
                  experienceTileClasses[index % experienceTileClasses.length]
                }`}
                style={{
                  backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.16) 42%, rgba(0,0,0,0.02)), url("${photo.src}")`,
                }}
              >
                <div className="pointer-events-none absolute inset-0 bg-[#7c3aed]/0 transition duration-500 group-hover:bg-[#7c3aed]/10" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                  <span>
                    <span className="block text-xs font-black uppercase tracking-[0.22em] text-[#c4b5fd]">
                      {photo.title}
                    </span>
                    <span className="mt-1 block text-sm font-semibold leading-5 text-white/82">
                      {photo.caption}
                    </span>
                  </span>
                  <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xs font-black text-white/78 backdrop-blur sm:flex">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-white/80 sm:flex-row">
            <p className="text-sm uppercase tracking-[0.2em] text-white/70">
              Page {galleryPage + 1} of {galleryPages.length}
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setGalleryPage((prev) => Math.max(prev - 1, 0))}
                disabled={galleryPage === 0}
                className="rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:border-[#7c3aed]/70 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setGalleryPage((prev) => Math.min(prev + 1, galleryPages.length - 1))}
                disabled={galleryPage >= galleryPages.length - 1}
                className="rounded-full border border-white/12 bg-[#7c3aed] px-4 py-2 text-sm font-bold uppercase tracking-[0.12em] text-[#111827] transition hover:bg-[#f3efff] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden border-t border-white/10 bg-[#111111] px-5 py-14 sm:px-8 lg:px-12">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#7c3aed]/60 to-transparent" />
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.55fr_0.8fr]">
          <div className="section-reveal">
            <div className="ambient-float mb-7 inline-flex rounded-2xl border border-white/20 bg-[#f3efff] px-4 py-3 shadow-2xl shadow-black/25">
              <Image
                src="/assets/logo-cretivox.png"
                alt="Cretivox"
                width={146}
                height={44}
                className="h-auto w-32 object-contain"
              />
            </div>
            <h2 className="max-w-2xl text-3xl font-black leading-tight text-white sm:text-5xl">
              Let&apos;s build something that people actually want to click.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/58">
              Muhammad Dava Kayla Kalam Perdana, Computer Science student
              focused on web development, UI/UX, decision-support systems, and
              interactive data-based applications.
            </p>
          </div>

          <div className="stagger-group">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.22em] text-[#7c3aed]">
              Navigasi
            </p>
            <div className="grid gap-3">
              {navLinks.map(([label, href]) =>
                href ? (
                  <a
                    key={label}
                    href={href ?? undefined}
                    aria-label={`Navigate to ${label}`}
                    className="stagger-item text-base font-semibold text-white/62 transition hover:text-white"
                  >
                    {label}
                  </a>
                ) : (
                  <button
                    key={label}
                    type="button"
                    onClick={onLogout}
                    className="stagger-item text-left text-base font-semibold text-white/62 transition hover:text-white"
                  >
                    {label}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="stagger-group" id="terhubung">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.22em] text-[#7c3aed]">
              Terhubung
            </p>
            <div className="grid grid-cols-2 gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http") ? "noreferrer" : undefined
                  }
                  className="stagger-item magnetic rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3 text-sm font-black text-white/70 transition hover:border-[#7c3aed]/70 hover:text-[#7c3aed]"
                >
                  <span className="mr-2 inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/5 text-[#7c3aed]">
                    {socialIcons[social.name]}
                  </span>
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/42 sm:flex-row sm:items-center sm:justify-between">
          <p>Built with Next.js, Tailwind CSS, GSAP.</p>
          <p>© 2026 Muhammad Dava Kayla Kalam Perdana | Cretivox Endurance Test | All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
