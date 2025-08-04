import Image from "next/image";

// Import SVG logos – ensure these SVGs are in your /public folder
import Python from "../../public/python.svg";
import Linux from "../../public/linux.svg";
import Apache from "../../public/apache.svg";
import PHP from "../../public/php.svg";
import NodeJS from "../../public/node.svg";
import ReactJS from "../../public/react.svg";
import JavaScript from "../../public/javascript.svg";
import Tailwind from "../../public/tailwind.svg";
import HTML from "../../public/html.svg";
import Java from "../../public/java.svg";
import TypeScript from "../../public/typescript.svg";
import ExpressJS from "../../public/express.svg";
import NextJS from "../../public/nextjs.svg";
import MySQL from "../../public/mysql.svg";
import Postman from "../../public/postman.svg";
import Figma from "../../public/figma.svg";
import Git from "../../public/git.svg";
import GitHub from "../../public/github.svg";

interface SkillsDataType {
  name: string;
  logo: any;
}

export default function Skills() {
  const industrySkills: string[] = [
    "AI", "ML", "Data Science", "Data Analysis", "DBMS",
    "Application Development", "System Administrator", "Computer Networking",
    "Cryptography", "System Design", "Cloud Computing", "Firewalls",
    "AWS IAM", "Amazon EC2", "OOPs"
  ];

  const techSkills: SkillsDataType[] = [
    { name: "Python", logo: Python },
    { name: "Linux", logo: Linux },
    { name: "Apache", logo: Apache },
    { name: "PHP", logo: PHP },
    { name: "Node.js", logo: NodeJS },
    { name: "React.js", logo: ReactJS },
    { name: "JavaScript", logo: JavaScript },
    { name: "Tailwind CSS", logo: Tailwind },
    { name: "HTML", logo: HTML },
    { name: "Java", logo: Java },
    { name: "TypeScript", logo: TypeScript },
    { name: "Express.js", logo: ExpressJS },
    { name: "Next.js", logo: NextJS },
    { name: "MySQL", logo: MySQL },
    { name: "Postman", logo: Postman },
    { name: "Figma", logo: Figma },
    { name: "Git", logo: Git },
    { name: "GitHub", logo: GitHub }
  ];

  return (
    <div
      id="skills"
      className="p-4 flex flex-col justify-center items-center bg-gray-300 gap-y-12 pt-16"
    >
      <div className="text-xl sm:text-2xl text-black font-semibold border-4 border-black p-2">
        Skills
      </div>

      {/* Industry Knowledge without logos */}
      <div className="w-[90%] sm:w-[70%] flex flex-col items-center text-center">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">
          Industry Knowledge
        </h3>
        <div className="flex flex-wrap justify-center gap-3">
          {industrySkills.map((skill, idx) => (
            <span
              key={idx}
              className="bg-white text-black border border-black px-4 py-1 rounded-full text-sm shadow-md hover:bg-black hover:text-white transition duration-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Tools & Technologies with logos */}
      <div className="w-full flex flex-col items-center">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">
          Tools & Technologies
        </h3>
        <div className="w-[90%] sm:w-[80%] lg:w-[70%] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
          {techSkills.map((skill, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center gap-y-2 hover:scale-110 duration-300"
            >
              <Image src={skill.logo} alt={skill.name} width={60} height={60} />
              <div className="text-sm sm:text-base text-black text-center">{skill.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
