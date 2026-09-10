import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    num: "01",
    name: "Personal Portfolio Website",
    category: "3D Interactive Web Experience",
    tools: "React 18, TypeScript, Three.js, React Three Fiber, Rapier 3D Physics, GSAP ScrollTrigger, Vite",
    image: "/images/personal-portfolio.png",
    link: "https://github.com/aradhyathate/Personal---Porfolio",
  },
  {
    num: "02",
    name: "Bank Management System",
    category: "Desktop Banking Software",
    tools: "Java, Java Swing, JDBC, MySQL, OOP Architecture, AWT",
    image: "/images/bank-management.png",
    link: "https://github.com/aradhyathate/BankManagementSystem",
  },
  {
    num: "03",
    name: "TechPilot Gaming Gear",
    category: "E-Commerce Web Project",
    tools: "HTML5, CSS3, JavaScript, Bootstrap, Responsive UI",
    image: "/images/techpilot.png",
    link: "https://techpilot-gaming-gear-and-accessori.vercel.app",
  },
  {
    num: "04",
    name: "Space Invaders Arcade",
    category: "Java 2D Game Development",
    tools: "Java, Java Swing, 2D Graphics, OOP, Collision Engine",
    image: "/images/space-invaders.png",
    link: "https://github.com/aradhyathate/SpaceInvaders",
  },
  {
    num: "05",
    name: "Pac-Man Classic Game",
    category: "Java Game Development",
    tools: "Java, Java Swing, 2D Graphics, Ghost AI, Collision Logic",
    image: "/images/pacman.png",
    link: "https://github.com/aradhyathate/Pac---Man",
  },
  {
    num: "06",
    name: "Apple Vision Pro Clone",
    category: "Interactive Web Experience",
    tools: "HTML5, CSS3, JavaScript, GSAP, Locomotive Scroll, Canvas",
    image: "/images/apple-vision-pro.png",
    link: "https://apple-vision-pro-ivory.vercel.app/",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (!box || box.length === 0) return 0;
      const container = document.querySelector(".work-container");
      if (!container) return 0;
      const rectLeft = container.getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement
        ? box[0].parentElement.getBoundingClientRect().width
        : window.innerWidth;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2 || 0;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
      return translateX;
    }

    translateX = setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pinSpacing: true,
        pin: true,
        pinType: "transform",
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    function handleResize() {
      translateX = setTranslateX();
      ScrollTrigger.refresh();
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.num}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={`Work image of ${project.name}`}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
