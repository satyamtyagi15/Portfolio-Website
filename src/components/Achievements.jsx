import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Tilt } from 'react-tilt';
import * as THREE from 'three';
import styles from './Achievements.module.css';

const hackathonWins = [
  {
    id: 'healthx-2026',
    title: 'HEALTHX 2026 — 1st Place (Overall Champion)',
    badge: '🥇 1st Place · ₹15,000',
    org: 'K.R. Mangalam University (SMAS) · Gurugram · Oct 23–24, 2026',
    description:
      'Secured 1st Place (Overall Champion) as Team Sanjeevani AI at HEALTHX 2026, a 36-hour National Healthcare Innovation Hackathon (₹40,000 prize pool) hosted by K.R. Mangalam University, Gurugram.',
    highlights: [
      'Overall Champions Trophy & ₹15,000/- Cash Prize',
      'Certificates of Excellence & Official Merch',
      'Team Sanjeevani AI · 36-Hour National Hackathon'
    ],
    tags: ['1st Place', '₹15,000 Prize', 'Overall Champion'],
    images: [
      '/assets/hackathons/healthx-2026/photo-6.jpg',
      '/assets/hackathons/healthx-2026/photo-1.jpg',
      '/assets/hackathons/healthx-2026/photo-3.jpg',
      '/assets/hackathons/healthx-2026/photo-2.jpg',
      '/assets/hackathons/healthx-2026/photo-7.jpg',
      '/assets/hackathons/healthx-2026/photo-4.jpg',
      '/assets/hackathons/healthx-2026/photo-5.jpg'
    ],
    links: [
      {
        label: '🔗 LinkedIn Post',
        url: 'https://www.linkedin.com/posts/shivam-tyagi151s_healthx2026-hackathonwinner-firstplace-activity-7520123032124813312-33Em'
      }
    ]
  },
  {
    id: 'health-a-thon-3',
    title: 'HEALTH-A-THON 3.0 — Gem of Health-A-Thon & Best Innovation Award',
    badge: '💎 Gem Award · ₹5,000',
    org: 'Lloyd Institute of Management & Technology × IIC · Greater Noida · Nov 25–26, 2026',
    description:
      'Won the prestigious "Gem of Health-A-Thon 3.0" & "Best Innovation Award" (Best innovative idea with real-world compliance) at the Healthcare Tech-A-Thon under the theme "Smart Healthcare Solutions: Diagnose Early, Treat Precisely, Heal Faster".',
    highlights: [
      '₹5,000/- Cash Prize & Best Innovation Award',
      'Gem of Health-A-Thon 3.0 Trophy & Certificate',
      'Theme: Smart Healthcare Solutions (IIC × Lloyd)'
    ],
    tags: ['Gem of Health-A-Thon', '₹5,000 Cash Prize', 'Best Innovation'],
    images: [
      '/assets/hackathons/health-a-thon-3/photo-1.jpg',
      '/assets/hackathons/health-a-thon-3/photo-2.jpg',
      '/assets/hackathons/health-a-thon-3/photo-3.jpg',
      '/assets/hackathons/health-a-thon-3/photo-4.jpg'
    ],
    links: []
  },
  {
    id: 'hackindia-2026',
    title: 'HackIndia AI & DeepTech 2026 — 2nd Runner-Up',
    badge: '🥈 2nd Runner-Up',
    org: 'HackIndia × C# Corner · ABESEC, Ghaziabad · May 13, 2026',
    description:
      'Led Team Error404 (with Shivam Tyagi) to secure 2nd Runner-Up at the HackIndia AI & DeepTech Hackathon at ABES Engineering College, Ghaziabad — competing among top builders across AI, DeepTech, and Web3.',
    highlights: [
      'Trophy, Medal & Certificates of Achievement',
      '10K SHARP Tokens & Internship Opportunity',
      'Team Error404 · AI, DeepTech & Web3 Track'
    ],
    tags: ['2nd Runner-Up', 'Team Error404', '10K SHARP Tokens'],
    images: [
      '/assets/hackathons/hackindia-2026/photo-2.jpg',
      '/assets/hackathons/hackindia-2026/photo-5.jpg',
      '/assets/hackathons/hackindia-2026/photo-1.jpg',
      '/assets/hackathons/hackindia-2026/photo-3.jpg',
      '/assets/hackathons/hackindia-2026/photo-6.jpg',
      '/assets/hackathons/hackindia-2026/photo-4.jpg'
    ],
    links: [
      {
        label: '🔗 LinkedIn Post',
        url: 'https://www.linkedin.com/posts/satyam-tyagi1s_error404-hackindia-abesec-activity-7460707886625742848-lAD1'
      }
    ]
  },
  {
    id: 'ideaverse-2025',
    title: 'IDEAVERSE’25 — Runner-Up',
    badge: '🏆 Runner-Up',
    org: 'Bit Brain Club × WhiteHat Community · ABESIT · May 24, 2025',
    description:
      'Team Visionaries secured Runner-Up at the IdeaVerse 2025 Innovation Marathon in ABESIT Auditorium, advancing from hundreds of entries through Top 30 online screening, Top 10 semi-finals, and the Grand Finale jury pitch.',
    highlights: [
      'Trophy & Certificate of Achievement',
      'Direct Entry into Aarambh (IIC, ABESIT & InDiLearn)',
      'Team Visionaries · 3-Round Innovation Sprint'
    ],
    tags: ['Runner-Up', 'Team Visionaries', 'Aarambh Entry'],
    images: [
      '/assets/hackathons/ideaverse-2025/photo-2.jpg',
      '/assets/hackathons/ideaverse-2025/photo-4.jpg',
      '/assets/hackathons/ideaverse-2025/photo-3.jpg',
      '/assets/hackathons/ideaverse-2025/photo-6.jpg',
      '/assets/hackathons/ideaverse-2025/photo-5.jpg',
      '/assets/hackathons/ideaverse-2025/photo-1.jpg'
    ],
    links: [
      {
        label: '🔗 LinkedIn Post',
        url: 'https://www.linkedin.com/posts/satyam-tyagi1s_ideaverse2025-runnerup-innovationmarathon-activity-7332686541619609600-5cWm'
      }
    ]
  }
];

const certificationsList = [
  {
    title: 'Web Development Entrance Test – Infyntrek Systèmes',
    url: 'https://drive.google.com/file/d/1NwjDTtBNGBGw5h_9Livtky6jxNjeayoN/view?usp=drivesdk&usp=embed_facebook'
  },
  {
    title: 'Prompt Engineering for Everyone – Cognitive Class',
    url: 'https://www.linkedin.com/in/satyam-tyagi1s/overlay/Certifications/1352490190/treasury/?profileId=ACoAAFU3ldgBLw5s_t_vxl5yyKh4wdL2NT-0Q9U'
  },
  {
    title: 'JavaScript (HTML, CSS, JS) – ABESIT',
    url: 'https://www.linkedin.com/in/satyam-tyagi1s/overlay/Certifications/1022924158/treasury/?profileId=ACoAAFU3ldgBLw5s_t_vxl5yyKh4wdL2NT-0Q9U'
  },
  {
    title: 'Microsoft Certified: Azure Fundamentals – Simplilearn',
    url: 'https://www.linkedin.com/in/satyam-tyagi1s/overlay/Certifications/847055781/treasury/?profileId=ACoAAFU3ldgBLw5s_t_vxl5yyKh4wdL2NT-0Q9U'
  },
  {
    title: 'Introduction to Artificial Intelligence – Simplilearn',
    url: 'https://www.linkedin.com/in/satyam-tyagi1s/overlay/Certifications/350270148/treasury/?profileId=ACoAAFU3ldgBLw5s_t_vxl5yyKh4wdL2NT-0Q9U'
  },
  {
    title: 'AI Skills Fest 2026 – Microsoft',
    url: 'https://www.credly.com/badges/9ee072d2-4aa3-4348-904d-6c133ae689e1/public_url'
  },
  {
    title: 'GSSoC’2026 – GirlScript Summer of Code',
    url: 'https://www.linkedin.com/in/satyam-tyagi1s/overlay/Certifications/964098727/image-list/?profileId=ACoAAFU3ldgBLw5s_t_vxl5yyKh4wdL2NT-0Q9U'
  },
  {
    title: 'AI FOR ALL – Intel & CBSE (AI Aware) · 2025',
    url: 'https://www.linkedin.com/in/satyam-tyagi1s/overlay/Certifications/2042196261/treasury/?profileId=ACoAAFU3ldgBLw5s_t_vxl5yyKh4wdL2NT-0Q9U'
  },
  {
    title: 'React Hooks Crash Course – GreatStack',
    url: 'https://drive.google.com/file/d/16urS_iNJ6I6rrfFbxEplunPORwZqEYtH/view?usp=drivesdk'
  },
  {
    title: 'JavaScript Fundamentals – GreatStack',
    url: 'https://drive.google.com/file/d/1nO5Ew9nfrFk96kkOihWMolKz5v-xKjwA/view?usp=drivesdk'
  },
  {
    title: 'Python Essentials 1 – Cisco · Apr 2026',
    url: 'https://www.credly.com/badges/6a380afb-cbff-43d8-b017-59e22773bfae/linked_in_profile'
  },
  {
    title: 'The Complete Power BI Practical Course 2026 – Udemy',
    url: 'https://drive.google.com/file/d/1T_9D3psQsrNvg9HsHUzABv7GYRxWKR9t/view?usp=drivesdk'
  },
  {
    title: 'Advanced Product Management – Udemy',
    url: 'https://drive.google.com/file/d/1L3CLFjlBtoZijixKMxkI1ElScQvFT40w/view?usp=drivesdk'
  },
  {
    title: 'Start a Business: Design Thinking – Udemy',
    url: 'https://drive.google.com/file/d/1lMDGr8aApj9tQqpMoHl-N4FH6ZrxplkJ/view?usp=drivesdk'
  },
  {
    title: 'Startup Growth Strategies – Udemy',
    url: 'https://drive.google.com/file/d/1IMSFPCstsRG08wf5g5c6IWsa7QxNP49V/view?usp=drivesdk'
  },
  {
    title: 'Business Model Canvas Masterclass – Udemy',
    url: 'https://drive.google.com/file/d/18IqyY086uJnL0p4gR-fsOaCaObnur5ar/view?usp=drivesdk'
  },
  {
    title: 'Entrepreneurship Course – Infosys Springboard',
    url: 'https://drive.google.com/file/d/1qnkSyJiZaR88WSVSYAVdGjHNEEcdZSFj/view?usp=drivesdk'
  },
  {
    title: 'Network Fundamentals – Infosys Springboard',
    url: 'https://drive.google.com/file/d/1YD_YSWYU19Z0HS3oA3RAHBESLvU_Ae4S/view?usp=drivesdk'
  },
  {
    title: 'Database Management System Part‑1 – Infosys Springboard',
    url: 'https://drive.google.com/file/d/12YtCyxJKjySKb-MPuVCs7dsHDq281rp0/view?usp=drivesdk'
  },
  {
    title: 'Power BI Practical Course 2026 – Udemy',
    url: 'https://drive.google.com/file/d/1T_9D3psQsrNvg9HsHUzABv7GYRxWKR9t/view?usp=drivesdk'
  },
  { title: 'Data Structures & Algorithms (C++/Java) – Self-Paced' },
  { title: 'Go for Backend Engineering – Self-Paced' }
];

const oracleAchievement = {
  id: 'oracle-agentic-ai',
  title: 'Oracle Certified Foundations Associate — Agentic AI',
  badge: '🎓 Oracle Certified',
  org: 'Oracle University · Aug 07, 2026 (Valid until Aug 2028)',
  description:
    'Earned the Oracle Agentic AI Certified Foundations Associate credential through a hands-on program building AI agents from scratch with LangChain, OpenAI Agents SDK, Model Context Protocol (MCP) servers, and OCI Enterprise AI Agents.',
  highlights: [
    'LangChain, OpenAI Agents SDK & Real MCP Servers',
    'OCI Enterprise AI Agents & Oracle AI Database',
    'Official Certificate & Digital Recognition Badge'
  ],
  tags: ['Oracle Certified', 'Agentic AI', 'MCP & LangChain'],
  images: [
    '/assets/achievements/oracle-agentic-ai/photo-1.jpg',
    '/assets/achievements/oracle-agentic-ai/photo-2.jpg'
  ],
  links: [
    {
      label: '🔗 LinkedIn Post',
      url: 'https://www.linkedin.com/posts/satyam-tyagi1s_oracle-agenticai-certification-activity-7491461026568327168-nWrJ'
    },
    {
      label: '✅ Verify Credential',
      url: 'https://lnkd.in/gKTP5zNC'
    }
  ]
};

const HackathonWinCard = ({ win, onOpenLightbox, horizontal = false, extraClass = '' }) => {
  const [imgIndex, setImgIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const handlePrev = (e) => {
    e.stopPropagation();
    setDirection(-1);
    setImgIndex((prev) => (prev === 0 ? win.images.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setDirection(1);
    setImgIndex((prev) => (prev === win.images.length - 1 ? 0 : prev + 1));
  };

  const handleDot = (e, idx) => {
    e.stopPropagation();
    setDirection(idx >= imgIndex ? 1 : -1);
    setImgIndex(idx);
  };

  const handleOpenImage = (e) => {
    e.stopPropagation();
    onOpenLightbox(win.images, imgIndex, win.title);
  };

  const stopTiltEvent = (e) => e.stopPropagation();

  return (
    <Tilt
      options={{ max: 14, scale: 1.02, speed: 450, perspective: 1100 }}
      className={`${styles.winTiltWrap} ${extraClass}`}
    >
      <div className={`${styles.achCard} ${styles.winCard} ${horizontal ? styles.winCardHorizontal : ''}`}>
        <div
          className={`${styles.winMediaStage} ${horizontal ? styles.winMediaStageHorizontal : ''}`}
          onPointerDown={stopTiltEvent}
          onTouchStart={stopTiltEvent}
          onClick={handleOpenImage}
          role="button"
          tabIndex={0}
          aria-label={`Open full size photo of ${win.title}`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpenImage(e);
            }
          }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.img
              key={win.images[imgIndex]}
              src={win.images[imgIndex]}
              alt={`${win.title} — photo ${imgIndex + 1}`}
              className={styles.winImage}
              custom={direction}
              initial={{ opacity: 0, rotateY: direction > 0 ? 32 : -32, scale: 0.92 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: direction > 0 ? -32 : 32, scale: 0.92 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </AnimatePresence>

          <span className={styles.winRankBadge}>{win.badge}</span>
          <span className={styles.expandHint}>🔍 Full View</span>

          {win.images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                className={`${styles.carouselBtn} ${styles.carouselPrev}`}
                onPointerDown={stopTiltEvent}
                onTouchStart={stopTiltEvent}
                onClick={handlePrev}
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next photo"
                className={`${styles.carouselBtn} ${styles.carouselNext}`}
                onPointerDown={stopTiltEvent}
                onTouchStart={stopTiltEvent}
                onClick={handleNext}
              >
                ›
              </button>
              <div
                className={styles.carouselControls}
                onPointerDown={stopTiltEvent}
                onTouchStart={stopTiltEvent}
                onClick={stopTiltEvent}
              >
                <div className={styles.carouselDots}>
                  {win.images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`View photo ${idx + 1}`}
                      className={`${styles.carouselDot} ${idx === imgIndex ? styles.carouselDotActive : ''}`}
                      onClick={(e) => handleDot(e, idx)}
                    />
                  ))}
                </div>
                <span className={styles.photoCounter}>
                  {imgIndex + 1} / {win.images.length}
                </span>
              </div>
            </>
          )}
        </div>

        <div className={styles.winBody}>
          <h3>{win.title}</h3>
          <p className={styles.org}>{win.org}</p>
          <p className={styles.winDesc}>{win.description}</p>

          <ul className={styles.winHighlights}>
            {win.highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <div className={styles.winTags}>
            {win.tags.map((t, idx) => (
              <span key={idx} className={styles.tag}>{t}</span>
            ))}
          </div>

          {win.links && win.links.length > 0 && (
            <div
              className={styles.winLinks}
              onPointerDown={stopTiltEvent}
              onTouchStart={stopTiltEvent}
              onClick={stopTiltEvent}
            >
              {win.links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.winLinkBtn}
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </Tilt>
  );
};

const ImageLightbox = ({ lightbox, onClose, onPrev, onNext, onSelect }) => {
  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onNext();
      else if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox, onClose, onPrev, onNext]);

  if (!lightbox) return null;

  return ReactDOM.createPortal(
    <div
      className={styles.lightboxOverlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={lightbox.title}
    >
      <div
        className={styles.lightboxContainer}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.lightboxHeader}>
          <span className={styles.lightboxTitle}>{lightbox.title}</span>
          <div className={styles.lightboxHeaderRight}>
            <span className={styles.lightboxCounter}>
              {lightbox.index + 1} / {lightbox.images.length}
            </span>
            <button
              type="button"
              className={styles.lightboxCloseBtn}
              onClick={onClose}
              aria-label="Close full image viewer"
            >
              ✕
            </button>
          </div>
        </div>

        <div className={styles.lightboxStage}>
          {lightbox.images.length > 1 && (
            <button
              type="button"
              className={`${styles.lightboxNavBtn} ${styles.lightboxPrevBtn}`}
              onClick={onPrev}
              aria-label="Previous photo"
            >
              ‹
            </button>
          )}

          <img
            src={lightbox.images[lightbox.index]}
            alt={`${lightbox.title} — full photo ${lightbox.index + 1}`}
            className={styles.lightboxFullImage}
          />

          {lightbox.images.length > 1 && (
            <button
              type="button"
              className={`${styles.lightboxNavBtn} ${styles.lightboxNextBtn}`}
              onClick={onNext}
              aria-label="Next photo"
            >
              ›
            </button>
          )}
        </div>

        {lightbox.images.length > 1 && (
          <div className={styles.lightboxThumbs}>
            {lightbox.images.map((src, idx) => (
              <button
                key={src + idx}
                type="button"
                className={`${styles.lightboxThumbBtn} ${idx === lightbox.index ? styles.lightboxThumbActive : ''}`}
                onClick={() => onSelect(idx)}
                aria-label={`Select photo ${idx + 1}`}
              >
                <img src={src} alt={`Thumbnail ${idx + 1}`} className={styles.lightboxThumbImg} />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};

const Achievements = () => {
  const containerRef = useRef(null);
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (images, index, title) => {
    setLightbox({ images, index, title });
  };

  const closeLightbox = () => setLightbox(null);

  const prevLightbox = () => {
    setLightbox((prev) =>
      prev
        ? { ...prev, index: prev.index === 0 ? prev.images.length - 1 : prev.index - 1 }
        : null
    );
  };

  const nextLightbox = () => {
    setLightbox((prev) =>
      prev
        ? { ...prev, index: prev.index === prev.images.length - 1 ? 0 : prev.index + 1 }
        : null
    );
  };

  const selectLightbox = (idx) => {
    setLightbox((prev) => (prev ? { ...prev, index: idx } : null));
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.z = 5;
    
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(200, 200);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    
    const geometry = new THREE.TetrahedronGeometry(1.5, 0);
    const edges = new THREE.EdgesGeometry(geometry);
    const material = new THREE.LineBasicMaterial({ color: 0xffd700, linewidth: 2 });
    const wireframe = new THREE.LineSegments(edges, material);
    scene.add(wireframe);

    const innerGeo = new THREE.TetrahedronGeometry(1.4, 0);
    const innerMat = new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.2 });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    scene.add(innerMesh);
    
    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.01;
      wireframe.rotation.y = time;
      wireframe.rotation.z = time * 0.5;
      innerMesh.rotation.y = time;
      innerMesh.rotation.z = time * 0.5;
      renderer.render(scene, camera);
    };
    animate();
    
    return () => {
      renderer.dispose();
      if (container && renderer.domElement) container.removeChild(renderer.domElement);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.3 }
    },
    exit: { opacity: 0, scale: 0.9, filter: "blur(15px)", transition: { duration: 0.5, ease: "easeInOut" } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 100, scale: 0.8, rotateZ: -10, filter: "blur(15px)" },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateZ: 0,
      filter: "blur(0px)",
      transition: { type: "spring", stiffness: 90, damping: 14, mass: 1 },
      transitionEnd: { filter: "", transform: "none" }
    }
  };

  return (
    <motion.div 
      className={styles.achievements} 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      <div style={{ position: 'relative' }}>
        <motion.h2 variants={itemVariants}>Trophies, badges & receipts.</motion.h2>
        <div ref={containerRef} style={{ position: 'absolute', top: '-60px', right: '0px', pointerEvents: 'none', opacity: 0.8 }}></div>
      </div>
      <motion.p className={styles.subheading} variants={itemVariants}>Recognition from hackathons, certifications I've earned along the way, and a few numbers that mark the journey so far.</motion.p>

      <motion.div className={styles.statsRow} variants={itemVariants}>
        <div className={styles.statBlock}><span>9+</span><br/>Production Projects</div>
        <div className={styles.statBlock}><span>4x</span><br/>Hackathons Won</div>
        <div className={styles.statBlock}><span>10+</span><br/>Languages / Stacks</div>
        <div className={styles.statBlock}><span>1</span><br/>YouTube Channel</div>
      </motion.div>

      <motion.h3 className={styles.sectionHeader} variants={itemVariants}>🏆 Hackathon Wins & Roles</motion.h3>
      <motion.div className={styles.grid} variants={itemVariants}>
        {hackathonWins.map((win) => (
          <HackathonWinCard
            key={win.id}
            win={win}
            onOpenLightbox={openLightbox}
            extraClass={win.id === 'ideaverse-2025' ? styles.ideaverseSlot : ''}
          />
        ))}
        <div className={`${styles.achCard} ${styles.roleCard} ${styles.ambassadorSlot}`}>
          <h3>Hackathon Ambassador @ HackHazards 2026</h3>
          <p className={styles.org}>NAMESPACE · Present</p>
          <p>Selected as ambassador for one of the largest innovation‑focused hackathons. Responsible for community outreach, networking, and increasing participation.</p>
          <span className={styles.tag}>Ambassador</span>
        </div>
        <div className={`${styles.achCard} ${styles.roleCard} ${styles.gssocSlot}`}>
          <h3>GSSoC 2026 — Contributor (AI Agents / Open Source)</h3>
          <p className={styles.org}>GirlScript Summer of Code</p>
          <p>Selected as Contributor/Mentee. Participating in AI Agents and Open Source tracks.</p>
          <span className={styles.tag}>Open Source</span>
        </div>
        <HackathonWinCard
          win={oracleAchievement}
          onOpenLightbox={openLightbox}
          horizontal
          extraClass={styles.oracleSlot}
        />
      </motion.div>

      <motion.h3 className={styles.sectionHeader} variants={itemVariants}>📜 Certifications & Licenses</motion.h3>
      <motion.div className={styles.certsGrid} variants={itemVariants}>
        {certificationsList.map((cert, idx) =>
          cert.url ? (
            <a
              key={idx}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.certCard} ${styles.certCardLink}`}
            >
              <span>{cert.title}</span>
              <span className={styles.certArrow} aria-hidden="true">↗</span>
            </a>
          ) : (
            <div key={idx} className={styles.certCard}>
              {cert.title}
            </div>
          )
        )}
      </motion.div>

      <motion.h3 className={styles.sectionHeader} variants={itemVariants}>🏅 Badges & Recognition</motion.h3>
      <motion.div className={styles.badgeGrid} variants={itemVariants}>
        <div className={styles.badgeItem}>
          <svg width="80" height="80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="10" width="80" height="80" rx="15" fill="none" stroke="#00f0ff" strokeWidth="2" strokeDasharray="4 2"/>
            <text x="50" y="45" textAnchor="middle" fill="#4dffb8" fontSize="10" fontFamily="Orbitron">GSSoC</text>
            <text x="50" y="65" textAnchor="middle" fill="#b026ff" fontSize="8" fontFamily="Orbitron">2026</text>
          </svg>
          <span>Contributor</span>
        </div>
        <div className={styles.badgeItem}>
          <svg width="80" height="80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="38" fill="none" stroke="#00f0ff" strokeWidth="2"/>
            <text x="50" y="45" textAnchor="middle" fill="#4dffb8" fontSize="9" fontFamily="Orbitron">AI Aware</text>
            <text x="50" y="65" textAnchor="middle" fill="#b026ff" fontSize="8" fontFamily="Orbitron">Intel</text>
          </svg>
          <span>Intel AI For All</span>
        </div>
        <div className={styles.badgeItem}>
          <svg width="80" height="80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <polygon points="50,15 75,35 75,65 50,85 25,65 25,35" fill="none" stroke="#b026ff" strokeWidth="2"/>
            <text x="50" y="55" textAnchor="middle" fill="#00f0ff" fontSize="8" fontFamily="Orbitron">Ambassador</text>
          </svg>
          <span>HackHazards '26</span>
        </div>
        <div className={styles.badgeItem}>
          <svg width="80" height="80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M20,50 L50,20 L80,50 L50,80 Z" fill="none" stroke="#4dffb8" strokeWidth="2"/>
            <text x="50" y="55" textAnchor="middle" fill="#00f0ff" fontSize="8" fontFamily="Orbitron">Python</text>
          </svg>
          <span>Cisco Certified</span>
        </div>
        <div className={styles.badgeItem}>
          <svg width="80" height="80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="15" y="25" width="70" height="50" rx="5" fill="none" stroke="#2c6bff" strokeWidth="2"/>
            <text x="50" y="55" textAnchor="middle" fill="#4dffb8" fontSize="8" fontFamily="Orbitron">Infosys</text>
          </svg>
          <span>Springboard</span>
        </div>
        <div className={styles.badgeItem}>
          <svg width="80" height="80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="38" fill="none" stroke="#ff5e3a" strokeWidth="2"/>
            <circle cx="50" cy="50" r="30" fill="none" stroke="#00f0ff" strokeWidth="1" strokeDasharray="4 3"/>
            <text x="50" y="46" textAnchor="middle" fill="#ff9e64" fontSize="9" fontFamily="Orbitron">Oracle</text>
            <text x="50" y="64" textAnchor="middle" fill="#00f0ff" fontSize="7.5" fontFamily="Orbitron">Agentic AI</text>
          </svg>
          <span>Oracle Certified</span>
        </div>
        <div className={styles.badgeItem}>
          <svg width="80" height="80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <polygon points="50,12 85,32 85,68 50,88 15,68 15,32" fill="none" stroke="#00f0ff" strokeWidth="2"/>
            <text x="50" y="46" textAnchor="middle" fill="#4dffb8" fontSize="8.5" fontFamily="Orbitron">AI Skills</text>
            <text x="50" y="64" textAnchor="middle" fill="#b026ff" fontSize="8" fontFamily="Orbitron">Microsoft</text>
          </svg>
          <span>AI Skills Fest '26</span>
        </div>
        <div className={styles.badgeItem}>
          <svg width="80" height="80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <polygon points="50,12 61,36 88,40 68,58 73,85 50,72 27,85 32,58 12,40 39,36" fill="none" stroke="#ffd700" strokeWidth="2"/>
            <text x="50" y="50" textAnchor="middle" fill="#ffd700" fontSize="8.5" fontFamily="Orbitron">1st Place</text>
            <text x="50" y="64" textAnchor="middle" fill="#00f0ff" fontSize="7" fontFamily="Orbitron">HEALTHX</text>
          </svg>
          <span>HEALTHX Champion</span>
        </div>
        <div className={styles.badgeItem}>
          <svg width="80" height="80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="18" width="72" height="64" rx="12" fill="none" stroke="#00f0ff" strokeWidth="2"/>
            <text x="50" y="46" textAnchor="middle" fill="#00f0ff" fontSize="9.5" fontFamily="Orbitron">Paytm</text>
            <text x="50" y="64" textAnchor="middle" fill="#4dffb8" fontSize="7" fontFamily="Orbitron">Agentathon</text>
          </svg>
          <span>Agentathon Lead</span>
        </div>
        <div className={styles.badgeItem}>
          <svg width="80" height="80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="36" fill="none" stroke="#ffd700" strokeWidth="2" strokeDasharray="6 3"/>
            <text x="50" y="46" textAnchor="middle" fill="#ffd700" fontSize="9" fontFamily="Orbitron">Snap AR</text>
            <text x="50" y="64" textAnchor="middle" fill="#4dffb8" fontSize="7.5" fontFamily="Orbitron">Bharat XR</text>
          </svg>
          <span>AR Lens Creator</span>
        </div>
      </motion.div>
      <ImageLightbox
        lightbox={lightbox}
        onClose={closeLightbox}
        onPrev={prevLightbox}
        onNext={nextLightbox}
        onSelect={selectLightbox}
      />
    </motion.div>
  );
};

export default Achievements;