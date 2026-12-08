import Link from "next/link";
import Container from "./Container";
import Counter from "./Counter";
import SectionHeading from "./SectionHeading";
import Image from "next/image";
function About() {
  return (
    <section className="pt-20 bg-[var(--about-bg)] " id="about">
      <Container>
        <SectionHeading
          heading="Meet"
          subheading="About Me"
          headingSpan=" The Developer "
        />
        <br />
        <div className="grid gap-10 grid-cols-1 md:grid-cols-5  pb-30 pt-10">
          {/* left part */}
          <div className=" flex justify-center  lg:col-span-2">
            <div className="relative w-fit">
              <div className="absolute top-14 -left-10 grid grid-cols-4 gap-3">
                {Array.from({ length: 16 }).map((_, index) => (
                  <span
                    key={index}
                    className="w-1.5 h-1.5 rounded-full bg-[#B98A80]"
                  />
                ))}
              </div>
              <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-[#F8EFE7] -z-10"></div>
              <Image
                src="/abtme.png"
                alt="Aarohi Modi"
                width={420}
                height={520}
                className="relative z-10 object-cover"
              />
              {/* Experience Badge */}
              <div
                className="absolute -bottom-6 -left-2 md:-left-6 px-6 py-5 text-center 
             bg-[#C78D55] rounded-2xl shadow-xl z-12"
              >
                <h1 className="text-white font-bold text-4xl">6+</h1>
                <p className="text-white  text-sm mt-1  leading-5">
                  Years of Experience
                </p>
                <hr className="w-[50%] mx-auto text-center mt-2 text-white" />
              </div>

              {/* star 1 */}
              <div className="absolute top-20 right-5 text-3xl text-[#A7B97B]">
                ✦
              </div>
              {/* star 2 */}
              <div className="absolute top-40 right-10 text-xl text-[#C98B82]">
                ✦
              </div>
              {/* Arrow*/}
              <div className="absolute bottom-32 -left-10 text-6xl text-[#C98B82] ">
                ↷
              </div>
            </div>
          </div>
          {/* right part */}
          <div className="lg:col-span-3 flex flex-col justify-center">
            <div className="max-w-[700px]">
              <h2 className="text-3xl lg:text-4xl text-[var(--about-name-heading)] font-bold leading-tight">
                Hi, I'am
                <span className="text-[#C98B82]"> Aarohi Modi</span>
              </h2>
            </div>

            <p className="mt-6 text-[var(--about-para)] leading-8">
              A Web Developer with 6+ years of experience in the web development
              field. I started my career working with HTML, CSS, Bootstrap, and
              PHP, gaining around 2 years of experience in building and managing
              websites. After that, I moved into WordPress development, where I
              have been working on different website projects and gaining
              practical experience in web development. <br />
              Over the past year, I've been focusing on expanding my skills in
              modern web development and learning the MERN stack. I've been
              building practical projects using React, Next.js, Node.js,
              Express, and MongoDB to strengthen my understanding of frontend
              and backend development. Now, I'm looking for opportunities as a
              React or MERN Stack Developer where I can bring my previous web
              development experience, apply my newly acquired skills, and
              continue growing as a developer.
            </p>
            <div className="mt-10 flex gap-5">
              <a
                href="/Aarohi_Modi_Resume.pdf"
                download="Aarohi-Modi-Resume.pdf"
              >
                {" "}
                <button className="px-8 py-4 cursor-pointer rounded-xl text-[var(--about-button-text)] bg-[var(--about-button-bg)]   font-medium hover:bg-neutral-800 transition-all duration-300">
                  Download Resume
                </button>
              </a>
              <Link href="https://github.com/aarohimodi">
                {" "}
                <button className="cursor-pointer px-8 py-4 rounded-xl text-[var(--about-button-text)] bg-[var(--about-button-bg)]   font-medium hover:bg-neutral-800 transition-all duration-300">
                  Github
                </button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
      <div className="relative py-20 ">
        <div className="absolute inset-0 bg-[url('/bg-image.jpg')] opacity-60 pointer-events-none" />

        <div className="relative">
          <Container>
            {/* <div className="mt-15 flex items-center justify-center text-center gap-3  ">
            <span className="text-3xl">🚀</span>
            <h3 className="text-3xl">My Journey</h3>
          </div> */}
            <div className="flex justify-center">
              <h5 className="text-center text-[20px] text-[#840500] bg-[#FEF8F8] rounded-xl inline-block font-semibold mx-auto px-4 py-1 mb-5">
                MY Journey
              </h5>
            </div>
            <h1 className="text-center font-bold text-3xl md:text-5xl ">
              A Story |{" "}
              <span className="text-[var(--about-highlight)]">Of Growth</span>
            </h1>
            <div className="relative mt-20  grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="mx-auto w-20 h-20 rounded-full bg-[#FFF1D6] shadow-2xl flex items-center justify-center text-3xl">
                  {"</>"}
                </div>
                <div className="mx-auto mt-2 h-8 w-[2px] border-l-2 border-dashed border-[#D8C8C0]" />
                <div className="mx-auto -mt-2 mb-3 w-4 h-4 rounded-full bg-white border-4 border-[#C98B82]" />

                <span className="inline-block mt-5 px-5 py-2 rounded-lg bg-[#F8D78A] font-semibold">
                  2019-2021
                </span>
                <h4 className="mt-4 text-lg font-bold">
                  HTML, CSS & JavaScript
                </h4>
                <p className="mt-2 text-sm text-[var(--about-story-text)] leading-7">
                  Built responsive websites using HTML, CSS and JavaScript,
                  focusing on UI development and clean layouts.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto w-20 h-20 rounded-full bg-[#E7F0FA] shadow-2xl flex items-center justify-center text-3xl">
                  W
                </div>

                <div className="mx-auto mt-2 h-8 w-[2px] border-l-2 border-dashed border-[#D8C8C0]" />

                <div className="mx-auto -mt-2 mb-3 w-4 h-4 rounded-full bg-white border-4 border-[#7C9BC4]" />

                <span className="inline-block mt-5 px-5 py-2 rounded-lg bg-[#C9DCF0] font-semibold">
                  2021-2023
                </span>

                <h4 className="mt-4 text-lg font-bold">
                  WordPress Development
                </h4>

                <p className="mt-2 text-sm  text-[var(--about-story-text)] leading-7">
                  Built and managed professional WordPress websites using
                  Elementor and other WordPress tools.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto w-20 h-20 rounded-full bg-[#EDF3E4] shadow-2xl flex items-center justify-center text-3xl">
                  ⚛️
                </div>

                <div className="mx-auto mt-2 h-8 w-[2px] border-l-2 border-dashed border-[#D8C8C0]" />

                <div className="mx-auto -mt-2 mb-3 w-4 h-4 rounded-full bg-white border-4 border-[#91A96D]" />

                <span className="inline-block mt-5 px-5 py-2 rounded-lg bg-[#D4E1BF] font-semibold">
                  2024-2025
                </span>

                <h4 className="mt-4 text-lg font-bold">
                  WordPress Maintenance
                </h4>

                <p className="mt-2 text-sm text-[var(--about-story-text)] leading-7">
                  Managed and maintained WordPress websites. Improved website
                  performance and loading speed.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto w-20 h-20 rounded-full bg-[#F0E9F5] shadow-2xl flex items-center justify-center text-3xl">
                  🚀
                </div>

                <div className="mx-auto mt-2 h-8 w-[2px] border-l-2 border-dashed border-[#D8C8C0]" />

                <div className="mx-auto -mt-2 mb-3 w-4 h-4 rounded-full bg-white border-4 border-[#8C7AA6]" />

                <span className="inline-block mt-5 px-5 py-2 rounded-lg bg-[#DCCDE8] font-semibold">
                  2025-2026
                </span>

                <h4 className="mt-4 text-lg font-bold">React & MERN Stack</h4>

                <p className="mt-2 text-sm  text-[var(--about-story-text)] leading-7">
                  Learning React, Next.js, TypeScript, Node.js, Express and
                  MongoDB while building real-world full-stack applications.
                </p>
              </div>
            </div>
            {/* Quick Facts */}
            <div className="mt-20 rounded-2xl border border-[#00000] px-8 py-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {/* Fact 1 */}
                <div className="flex items-start gap-5 px-5 py-4 lg:border-r border-[#00000]">
                  <div className="shrink-0 w-16 h-16 rounded-2xl bg-[#FBE9E3] flex items-center justify-center text-3xl">
                    💼
                  </div>

                  <div>
                    <h4 className="text-3xl font-bold">
                      <Counter target={6} suffix="+" speed={500} />
                    </h4>
                    <h5 className="mt-1 text-lg font-semibold">
                      Years Experience
                    </h5>
                    <p className="mt-2 text-sm  text-[var(--about-story-text)] leading-6">
                      In web development & client projects
                    </p>
                  </div>
                </div>

                {/* Fact 2 */}
                <div className="flex items-start gap-5 px-5 py-4 lg:border-r border-[#00000]">
                  <div className="shrink-0 w-16 h-16 rounded-2xl bg-[#EDF3E4] flex items-center justify-center text-3xl">
                    🌐
                  </div>

                  <div>
                    <h4 className="text-3xl font-bold">
                      {" "}
                      <Counter target={200} suffix="+" speed={100} />
                    </h4>
                    <h5 className="mt-1 text-lg font-semibold">
                      Websites Built
                    </h5>
                    <p className="mt-2 text-sm  text-[var(--about-story-text)] leading-6">
                      HTML, CSS, JS & WordPress
                    </p>
                  </div>
                </div>

                {/* Fact 3 */}
                <div className="flex items-start gap-5 px-5 py-4 lg:border-r border-[#00000]">
                  <div className="shrink-0 w-16 h-16 rounded-2xl bg-[#FFF1D6] flex items-center justify-center text-3xl">
                    👥
                  </div>

                  <div>
                    <h4 className="text-3xl font-bold">
                      {" "}
                      <Counter target={500} suffix="+" speed={70} />
                    </h4>
                    <h5 className="mt-1 text-lg font-semibold">
                      Happy Clients
                    </h5>
                    <p className="mt-2 text-sm  text-[var(--about-story-text)] leading-6">
                      Long-term relationships & satisfaction
                    </p>
                  </div>
                </div>

                {/* Fact 4 */}
                <div className="flex items-start gap-5 px-5 py-4">
                  <div className="shrink-0 w-16 h-16 rounded-2xl bg-[#F0E9F5] flex items-center justify-center text-3xl">
                    {"</>"}
                  </div>

                  <div>
                    <h4 className="text-xl font-bold">Learning Everyday</h4>
                    <p className="mt-2 text-sm  text-[var(--about-story-text)] leading-6">
                      Exploring MERN stack and building real-world projects
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </div>
      {/* <div className="bg-[#F9EFE7] py-20 bg-[url('/bg-image.jpg')]"></div> */}
    </section>
  );
}

export default About;
