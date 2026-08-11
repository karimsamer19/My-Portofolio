import { useEffect } from "react";
import { getSkills } from "../services/skills";
import { useState } from "react";
import SkillCardSkeleton from "./SkillCardSkeleton";

function SkillsSeciton() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadSkills() {
    try {
      const data = await getSkills();
      setSkills(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadSkills();
  }, []);

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl  md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, index) => (
                <SkillCardSkeleton key={index} />
              ))
            : skills.map((skill, key) => (
                <div
                  className="bg-card flex items-center p-6 rounded-lg shadow-xs card-hover"
                  key={key}
                >
                  <div className="text-left flex gap-3 items-center">
                    <div className="img-skill max-w-10">
                      <img
                        className="w-auto"
                        src={skill.img}
                        alt={skill.category.name}
                      />
                    </div>
                    <h3 className="font-semibold text-lg">{skill.title}</h3>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSeciton;
