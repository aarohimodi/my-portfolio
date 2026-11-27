import Container from "./Container";
import SectionHeading from "./SectionHeading";

function Skills() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading heading="Skills" />

        <p className="mt-5 text-center text-gray-600">
          Technologies and tools I use to build modern web experiences.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Frontend */}
          <div className="rounded-3xl border border-gray-200 p-8">
            <h3 className="text-2xl font-bold">Frontend</h3>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {/* skills will come here */}
            </div>
          </div>

          {/* Backend */}
          <div className="rounded-3xl border border-gray-200 p-8">
            <h3 className="text-2xl font-bold">Backend</h3>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {/* skills will come here */}
            </div>
          </div>

          {/* Database */}
          <div className="rounded-3xl border border-gray-200 p-8">
            <h3 className="text-2xl font-bold">Database</h3>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {/* skills will come here */}
            </div>
          </div>

          {/* CMS */}
          <div className="rounded-3xl border border-gray-200 p-8">
            <h3 className="text-2xl font-bold">CMS</h3>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {/* skills will come here */}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Skills;
