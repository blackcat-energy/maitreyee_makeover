import { useState, useRef, useEffect } from 'react';
import styles from './About.module.css';

const content = {
  en: {
    lang: 'English',
    bio: [
      `Hi, I am a makeup artist and salon owner with over 15 years of experience. My journey began from the upper floor of my own home, where I set up a small salon while raising my children. What started as a way to balance family and passion has now grown into a space where clients feel both cared for and transformed.`,
      `In earlier times, people would get ready for weddings and celebrations surrounded by their mothers, sisters, and loved ones — in a warm, homely environment. I have always tried to carry that feeling forward in my work. Unlike the often impersonal and glamorous image of the beauty industry, my salon focuses on warmth, comfort, and familiarity, ensuring that every client feels at ease, just as among their loved ones.`,
      `This blend of professional expertise and homely care defines my approach, making each makeover not just a transformation in looks, but an experience rooted in trust, comfort, and timeless beauty.`,
    ],
  },
  hi: {
    lang: 'हिन्दी',
    fontClass: 'hindi',
    bio: [
      `नमस्ते, मैं एक मेकअप आर्टिस्ट और सैलून ओनर हूँ जिन्हें 15 से अधिक वर्षों का अनुभव है। मेरी यात्रा मेरे अपने घर की ऊपरी मंजिल से शुरू हुई, जहाँ मैंने अपने बच्चों की परवरिश करते हुए एक छोटा सैलून स्थापित किया। जो परिवार और जुनून के बीच संतुलन बनाने के लिए शुरू हुआ था, वह अब एक ऐसी जगह बन गई है जहाँ ग्राहक खुद की देखभाल और बदलाव दोनों महसूस करते हैं।`,
      `पहले के समय में, लोग अपनी माँ, बहनों और प्रियजनों से घिरे हुए शादियों और उत्सवों की तैयारी करते थे — एक गर्म, घरेलू माहौल में। मैंने हमेशा अपने काम में उस भावना को आगे ले जाने की कोशिश की है। सौंदर्य उद्योग की अक्सर अवैयक्तिक और ग्लैमरस छवि के विपरीत, मेरा सैलून गर्मजोशी, आराम और परिचितता पर ध्यान देता है।`,
      `पेशेवर विशेषज्ञता और घरेलू देखभाल का यह मिश्रण मेरे दृष्टिकोण को परिभाषित करता है, जो प्रत्येक मेकओवर को न केवल दिखने में बदलाव बनाता है, बल्कि विश्वास, आराम और कालातीत सौंदर्य पर आधारित एक अनुभव बनाता है।`,
    ],
  },
  bn: {
    lang: 'বাংলা',
    fontClass: 'bengali',
    bio: [
      `নমস্কার, আমি একজন মেকআপ আর্টিস্ট এবং সেলুন মালিক যার ১৫ বছরেরও বেশি অভিজ্ঞতা রয়েছে। আমার যাত্রা শুরু হয়েছিল আমার নিজের বাড়ির উপরের তলা থেকে, যেখানে আমি সন্তানদের মানুষ করতে করতে একটি ছোট সেলুন তৈরি করেছিলাম। পরিবার ও আবেগের মধ্যে ভারসাম্য রাখার যে চেষ্টা ছিল, তা এখন এমন একটি জায়গায় পরিণত হয়েছে যেখানে গ্রাহকরা যত্ন ও রূপান্তর উভয়ই অনুভব করেন।`,
      `আগেকার দিনে মানুষ মায়েদের, বোনদের এবং প্রিয়জনদের ঘিরে বিয়ে ও উৎসবের প্রস্তুতি নিত — এক উষ্ণ, ঘরোয়া পরিবেশে। আমি সবসময় সেই অনুভূতিকে আমার কাজে এগিয়ে নিয়ে যাওয়ার চেষ্টা করেছি। সৌন্দর্য শিল্পের প্রায়শই নৈর্ব্যক্তিক ও গ্ল্যামারাস ভাবমূর্তির বিপরীতে, আমার সেলুন উষ্ণতা, স্বাচ্ছন্দ্য এবং পরিচিতির উপর মনোযোগ দেয়।`,
      `পেশাদার দক্ষতা এবং ঘরোয়া যত্নের এই মিশ্রণ আমার পদ্ধতিকে সংজ্ঞায়িত করে, প্রতিটি মেকওভারকে শুধু চেহারার রূপান্তর নয়, বরং বিশ্বাস, স্বাচ্ছন্দ্য এবং চিরন্তন সৌন্দর্যের উপর ভিত্তি করে একটি অভিজ্ঞতা করে তোলে।`,
    ],
  },
};

export default function About() {
  const [lang, setLang] = useState('en');
  const [fading, setFading] = useState(false);
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const switchLang = (newLang) => {
    if (newLang === lang) return;
    setFading(true);
    setTimeout(() => {
      setLang(newLang);
      setFading(false);
    }, 300);
  };

  const c = content[lang];

  return (
    <section id="about" className={styles.section} ref={sectionRef}>
      <div className={`container ${styles.inner} ${visible ? styles.visible : ''}`}>

        {/* Left: Text */}
        <div className={styles.textSide}>
          <p className={styles.label}>About Me</p>
          <h2 className="section-title">The Artist<br />Behind the Brush</h2>
          <div className="section-divider" />

          {/* Language Toggle */}
          <div className={styles.langToggle} role="group" aria-label="Language">
            {['en', 'hi', 'bn'].map((l) => (
              <button
                key={l}
                className={`${styles.langBtn} ${lang === l ? styles.langActive : ''}`}
                onClick={() => switchLang(l)}
                aria-pressed={lang === l}
              >
                {l === 'en' ? 'EN' : l === 'hi' ? 'हिन्दी' : 'বাংলা'}
              </button>
            ))}
          </div>

          {/* Bio Text */}
          <div className={`${styles.bio} ${fading ? styles.fading : ''} ${c.fontClass ? styles[c.fontClass] : ''}`}>
            {c.bio.map((para, i) => (
              <p key={i} className={styles.para}>{para}</p>
            ))}
          </div>

          <div className={styles.signature}>
            <span>✦ Seema Majumdar</span>
          </div>
        </div>

        {/* Right: Photo */}
        <div className={styles.photoSide}>
          <div className={styles.photoFrame}>
            {/* Replace this div with <Image> once you have the photo */}
            <div className={styles.photoPlaceholder}>
              
               <img src="/seema-portrait.jpg" alt="Seema" className={styles.circleImage} />
             
            </div>
            <div className={styles.photoDecor1} />
            <div className={styles.photoDecor2} />
          </div>

          {/* Experience badge */}
          <div className={styles.expBadge}>
            <strong>15+</strong>
            <span>Years of<br/>Excellence</span>
          </div>
        </div>
      </div>
    </section>
  );
}
