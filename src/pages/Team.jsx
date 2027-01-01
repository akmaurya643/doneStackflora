
import { PageIntro, BrandMark, Button } from '../components/ui';
import ContactCTA from '../components/ContactCTA';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import Pankaj from '../../public/images/pankaj.jpg';
import Rahul from '../../public/images/rahul.jpg';
import Riya from '../../public/images/riya.jpeg';
import Vaishnavi from '../../public/images/aditi.jpeg';
import Arisha from '../../public/images/arisha.jpeg';
import Manish from '../../public/images/manish.jpg';
import Rajkumari from '../../public/images/rajkumari.webp';
import Umar from '../../public/images/umar.webp';
import Akriti from '../../public/images/akriti.webp';
import Avnish from '../../public/images/avnish.webp';
import Sudhakar from '../../public/images/sudhakar.webp';
export default function Team() {
  const profiles = [
    {
      label: 'Founder & CEO',
      title: 'Avnish Maurya',
      color: '#d9dfcf',
      role: 'Founder & CEO',
      note: 'Avnish Maurya is the Founder and CEO of STACKFLORA, leading the company’s vision, strategic direction, and business growth. He specializes in full-stack web development, WordPress, React.js, and digital marketing. With a strong focus on technology, creativity, and innovation, he works on delivering scalable digital solutions that help businesses strengthen their online presence and achieve sustainable growth.',
      Image: Avnish,
    },
    {
      label: 'Employee',
      title: 'Pankaj Sahu',
      color: '#d9dfcf',
      role: 'SEO Specialist & GM',
      note: 'Pankaj Sahu serves as the SEO Specialist and General Manager at STACKFLORA. He is responsible for developing and implementing effective SEO strategies, improving website visibility, and strengthening organic search performance. He also contributes to team coordination, project management, and daily business operations, ensuring projects are executed efficiently while maintaining quality standards.',
      Image: Pankaj,
    },
    {
      label: 'Employee',
      title: 'Rahul Chakraborty',
      color: '#d9dfcf',
      role: 'Team Lead & Operations Manager',
      note: 'Rahul Chakraborty is the Team Lead and Operations Manager at STACKFLORA. He oversees team coordination, manages day-to-day operations, and ensures smooth execution of projects and business activities. With a focus on productivity, collaboration, and operational efficiency, he helps align team efforts with company objectives while maintaining a structured and result-oriented workflow.',
      Image: Rahul,
    },
    {
      label: 'Employee',
      title: 'Rajkumari Chudhary',
      color: '#d9dfcf',
      role: 'Meta Ads Specialist & Marketing Executive',
      note: 'Rajkumari Chudhary works as a Meta Ads Specialist and Marketing Executive at STACKFLORA. She focuses on planning and managing advertising campaigns across Facebook and Instagram to improve brand awareness, audience engagement, and lead generation. She also contributes to marketing strategies, campaign optimization, and performance monitoring to help businesses reach their target audiences effectively.',
      Image: Rajkumari,
    },
    {
      label: 'Employee',
      title: 'Manish Nigam',
      color: '#d9dfcf',
      role: 'Meta Ads Specialist & Google Ads Specialist',
      note: 'Manish Nigam is a Meta Ads and Google Ads Specialist at STACKFLORA. He focuses on creating, managing, and optimizing paid advertising campaigns across major digital platforms. His responsibilities include audience targeting, keyword planning, campaign performance analysis, and budget optimization. He works towards improving advertising efficiency, generating quality leads, and maximizing return on ad spend for business growth.',
      Image: Manish,
    },
    {
      label: 'Employee',
      title: 'Riya Rai',
      color: '#d9dfcf',
      role: 'Social Media Manager',
      note: 'Riya Rai serves as the Social Media Manager at STACKFLORA. She is responsible for managing social media platforms, planning content calendars, and maintaining a consistent brand presence across digital channels. She focuses on audience engagement, creative content coordination, social media growth, and brand communication to help businesses build stronger relationships with their online communities.',
      Image: Riya,
    },
    {
      label: 'Employee',
      title: 'Vaishnavi Kashyap',
      color: '#d9dfcf',
      role: 'Content Writer & Social Media Manager',
      note: 'Vaishnavi Kashyap works as a Content Writer and Social Media Manager at STACKFLORA. She specializes in creating engaging, informative, and audience-focused content for digital platforms. Her responsibilities include content research, copywriting, social media planning, and brand communication. She aims to create meaningful content that strengthens brand identity, improves audience engagement, and supports overall digital marketing objectives.',
      Image: Vaishnavi,
    },
    {
      label: 'Employee',
      title: 'Arisha Rajpoot',
      color: '#d9dfcf',
      role: 'Sales Executive & Marketing Executive',
      note: 'Arisha Rajpoot is a Sales and Marketing Executive at STACKFLORA. She contributes to business development, client communication, lead generation, and marketing activities. She focuses on understanding customer requirements, identifying potential business opportunities, and building positive client relationships. Her role supports the company’s sales initiatives, customer engagement, and overall business growth.',
      Image: Arisha,
    },
    {
      label: 'Employee',
      title: 'Sudhakar Tiripathi',
      color: '#d9dfcf',
      role: 'E-commerce | SEO Specialist | WordPress Developer',
      note: 'Sudhakar Tiripathi works as an E-commerce and SEO Specialist at STACKFLORA. He focuses on improving online store performance, optimizing product listings, and implementing SEO strategies to enhance search visibility. His responsibilities include e-commerce website optimization, product content management, keyword research, and organic growth initiatives that help businesses improve their online reach and customer experience.',
      Image: Sudhakar,
    },
    {
      label: 'Employee',
      title: 'Akriti Trivedi',
      color: '#d9dfcf',
      role: 'Operations Trainer',
      note: 'Akriti Trivedi serves as an Operations Trainer at STACKFLORA. She contributes to team development by supporting training activities, explaining operational processes, and helping team members understand their roles and responsibilities. She focuses on improving workflow knowledge, professional skills, coordination, and process consistency to support a productive and well-organized working environment.',
      Image: Akriti,
    },
    {
      label: 'Employee',
      title: 'Umar Khan',
      color: '#d9dfcf',
      role: 'White Hat SEO Specialist',
      note: 'Umar Khan is a White Hat SEO Specialist at STACKFLORA. He focuses on ethical, search-engine-friendly optimization techniques to improve website rankings and organic visibility. His responsibilities include keyword research, on-page and off-page SEO, technical SEO improvements, content optimization, and website performance analysis. He follows sustainable SEO practices designed to build long-term search authority and attract relevant organic traffic.',
      Image: Umar,
    },
  ];

  return (
    <>
      <PageIntro
        label="People / The thinking behind the work"
        title={
          <>
            Clear direction.
            <br />
            Connected disciplines.
          </>
        }
        description="STACKFLORA is founded by Avnish Maurya. The studio’s work brings web development, creative design, and digital marketing together."
      />

      <section className="pb-24">
        <div className="page-container">

          <div className="mb-10 flex flex-wrap items-center justify-between gap-5 border-y border-ink/15 py-6">
            <p className="text-[12px] text-ink/65">
              Founder profile
            </p>

            <span className="rounded-full border border-ink/15 px-3 py-1.5 text-[9px] tracking-widest">
              STACKFLORA
            </span>
          </div>

          {/* STACKFLORA TEAM SWIPER */}

          <div className="team-carousel">

            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              slidesPerView={3}
              spaceBetween={24}
              loop={true}
              speed={900}
              grabCursor={true}
              watchOverflow={true}
              navigation={{
                prevEl: '.team-prev',
                nextEl: '.team-next',
              }}
              pagination={{
                el: '.team-pagination',
                clickable: true,
              }}
              autoplay={{
                delay: 2800,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
                reverseDirection: true,
              }}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                  spaceBetween: 16,
                },
                600: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 24,
                },
              }}
              className="team-swiper"
            >
              {profiles.map((profile, index) => (
                <SwiperSlide key={profile.title}>
                  <article
                    className={`team-swiper-card team-float-${index % 3}`}
                    data-reveal
                  >
                    <div
                      className="relative flex aspect-[.88] items-center justify-center overflow-hidden rounded"
                      style={{ background: profile.color }}
                    >
                      {profile.Image ? (
                        <img
                          src={profile.Image}
                          alt={profile.title}
                          loading="lazy"
                          className="relative h-full w-full object-cover"
                        />
                      ) : (
                        <BrandMark
                          className="relative h-[65%] w-[65%] text-ink/65 [&_.fill-cream]:fill-[#d9dfcf]"
                        />
                      )}

                      <span className="absolute left-2 top-3 font-bold text-[9px] tracking-[.12em] text-black">
                        STACKFLORA / {profile.label}
                      </span>
                    </div>

                    <span className="mt-2 block text-[9px] uppercase tracking-[.13em] text-ink">
                      {profile.role}
                    </span>

                    <h2 className="mt-3 text-[27px] font-medium leading-tight tracking-[-.045em]">
                      {profile.title}
                    </h2>

                    <p className="mt-4 text-[13px] leading-7 text-ink/65">
                      {profile.note}
                    </p>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* SWIPER CONTROLS */}

            <div className="team-controls">
              <button
                type="button"
                className="team-prev"
                aria-label="Previous team member"
              >
                ←
              </button>

              <div className="team-pagination"></div>

              <button
                type="button"
                className="team-next"
                aria-label="Next team member"
              >
                →
              </button>
            </div>

          </div>

          {/* EXPERTISE SECTION - UNCHANGED */}

          <div className="mt-14 flex flex-col justify-between gap-8 rounded-[18px] bg-[#eeede7] p-8 md:flex-row md:items-center">
            <div>
              <h3 className="text-[25px] font-medium tracking-[-.04em]">
                Expertise shaped around each project.
              </h3>

              <p className="mt-3 max-w-[650px] text-[12px] leading-7 text-ink/65">
                STACKFLORA’s listed services span brand strategy, website design and development,
                SEO, and growth marketing. Discuss the people and skills your project needs.
              </p>
            </div>

            <Button to="/about" variant="outline" className="shrink-0">
              Our way of thinking
            </Button>
          </div>

        </div>
      </section>

      <ContactCTA />
    </>
  );
}
