window.MissionData = {
  profile: {
    name: "Shivam Rawat",
    title: "Cloud Computing & DevOps Engineer",
    subtitle: "Cloud Computing & DevOps Undergraduate",
    location: "Mathura, Uttar Pradesh, India",
    email: "chshivamrawat@gmail.com",
    academicEmail: "shivam.rawat_cs24@gla.ac.in",
    phone: "+91 7302630600",
    github: "https://github.com/Notshivamrawat",
    linkedin: "https://www.linkedin.com/in/shivam-rawat-51b527326",
    resume: "assets/resume/Shivam_Rawat.pdf"
  },
  metrics: [
    { label: "Deployments", value: "04", detail: "Cloud and frontend systems currently documented." },
    { label: "Certifications", value: "05", detail: "AWS, Oracle, Datacom and Java credentials verified." },
    { label: "Cloud Focus", value: "IaaS", detail: "Private cloud, AWS infrastructure and automation." },
    { label: "Mission State", value: "OK", detail: "Available for cloud internship opportunities." }
  ],
  services: [
    { name: "AWS", category: "Cloud Platform", icon: "aws", detail: "EC2, S3, VPC, Load Balancer and static hosting." },
    { name: "OpenNebula", category: "Private Cloud", icon: "opennebula", detail: "Private IaaS provisioning and lifecycle management." },
    { name: "Linux", category: "Operating Layer", icon: "linux", detail: "Shell, SSH, networking and server fundamentals." },
    { name: "Docker", category: "DevOps", icon: "docker", detail: "Containerization learning path for repeatable deployments." },
    { name: "GitHub", category: "Source Control", icon: "github", detail: "Version control, collaboration and project publishing." },
    { name: "Terraform", category: "IaC", icon: "terraform", detail: "Infrastructure as Code learning path." },
    { name: "Python", category: "Automation", icon: "python", detail: "Scripting and automation foundations." },
    { name: "Java", category: "Programming", icon: "java", detail: "Object-oriented programming and certification practice." },
    { name: "HTML", category: "Frontend", icon: "cloud", detail: "Semantic structure for accessible static sites." },
    { name: "CSS", category: "Interface", icon: "network", detail: "Responsive systems and handcrafted visual language." },
    { name: "JavaScript", category: "Interaction", icon: "terminal", detail: "Vanilla interactivity, terminal and dashboard logic." },
    { name: "Networking", category: "Cloud Network", icon: "server", detail: "VPC, subnets, route tables, security groups and NACL." }
  ],
  projects: [
    {
      id: "Deployment 001",
      title: "Private IaaS Cloud Platform",
      status: "Running",
      tech: ["OpenNebula", "Linux", "KVM", "SSH"],
      description: "Designed and deployed a complete private Infrastructure as a Service cloud using OpenNebula over KVM Hypervisor.",
      detail: "Implemented VM provisioning, lifecycle management and a self-service web portal similar to AWS EC2.",
      github: "",
      demo: ""
    },
    {
      id: "Deployment 002",
      title: "AWS Infrastructure Deployment",
      status: "Healthy",
      tech: ["AWS EC2", "S3", "VPC", "Load Balancer"],
      description: "Designed production-ready AWS infrastructure with custom VPC, EC2, S3 static hosting, routing and Elastic Load Balancer.",
      detail: "Focused on network boundaries, internet access, route design and practical cloud deployment flow.",
      github: "",
      demo: ""
    },
    {
      id: "Deployment 003",
      title: "Decode Labs Cloud Internship",
      status: "Active",
      tech: ["AWS", "Azure", "Cloud Computing"],
      description: "Working on industry-oriented cloud projects during Cloud Computing AWS/Azure internship at Decode Labs.",
      detail: "Remote internship scheduled for July 2026 to August 2026 with applied cloud project exposure.",
      github: "",
      demo: ""
    },
    {
      id: "Deployment 004",
      title: "Flipkart UI Clone",
      status: "Deployed",
      tech: ["HTML", "CSS", "Responsive Design"],
      description: "Pixel-focused responsive Flipkart homepage clone demonstrating modern frontend fundamentals.",
      detail: "Built to practice layout precision, responsive behavior and production-minded static UI construction.",
      github: "",
      demo: ""
    }
  ],
  timeline: [
    { title: "Started B.Tech", detail: "Entered Computer Science Engineering with Cloud Computing specialization at GLA University." },
    { title: "Oracle Certifications", detail: "Validated OCI Foundations and Architect Associate learning paths." },
    { title: "AWS Academy", detail: "Completed AWS Academy Graduate credential and built practical cloud infrastructure knowledge." },
    { title: "Cloud Club", detail: "Joined GLA Cloud Club technical team and supported workshops and technical events." },
    { title: "OpenNebula", detail: "Built a private IaaS cloud using OpenNebula over KVM Hypervisor." },
    { title: "Decode Labs Internship", detail: "Started Cloud Computing AWS/Azure internship track at Decode Labs." },
    { title: "Mission Continues", detail: "Continuing toward deeper DevOps, automation and infrastructure engineering." }
  ],
  certificates: [
    { title: "AWS Academy Graduate", issuer: "Amazon Web Services", url: "https://www.credly.com/badges/860dc1a4-8281-48b9-8bc7-ddf2dc7cf8d4/print" },
    { title: "Oracle Cloud Infrastructure Foundations Associate", issuer: "Oracle", url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=B4B0FF1209F3232A1C251FD3D004FA7121B69B2320ADE700191340E191DC3C8D" },
    { title: "Oracle Cloud Infrastructure Architect Associate", issuer: "Oracle", url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=5B072B9509BB2DADEF5F02FFD94C229DE42A51CF5A034DBC98A7DC0209CB28A6" },
    { title: "Datacom Job Simulation", issuer: "Forage", url: "https://www.theforage.com/completion-certificates/gCW7Xki5Y3vNpBmnn/qsuRRyXDZ7Dj2QFx4_gCW7Xki5Y3vNpBmnn_69f171a34ab307fc5c90585e_1777958614646_completion_certificate.pdf" },
    { title: "SoloLearn Java", issuer: "SoloLearn", url: "https://www.sololearn.com/en/certificates/CC-NUQQNSYI" }
  ],
  contacts: [
    { label: "GitHub", detail: "Notshivamrawat", url: "https://github.com/Notshivamrawat", icon: "github" },
    { label: "LinkedIn", detail: "Professional network", url: "https://www.linkedin.com/in/shivam-rawat-51b527326", icon: "linkedin" },
    { label: "Resume", detail: "Download PDF", url: "assets/resume/Shivam_Rawat.pdf", icon: "download" },
    { label: "Email", detail: "chshivamrawat@gmail.com", url: "mailto:chshivamrawat@gmail.com", icon: "mail" }
  ]
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

document.addEventListener("DOMContentLoaded", () => {
  const loader = $("[data-loader]");
  const header = $("[data-header]");
  const navToggle = $("[data-nav-toggle]");
  const navMenu = $("[data-nav-menu]");

  document.body.classList.toggle("reduce-motion", window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  window.setTimeout(() => {
    if (loader) loader.classList.add("is-hidden");
  }, 720);

  window.addEventListener("scroll", () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  }, { passive: true });

  navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  $$(".nav__links a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu?.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  $$(".reveal").forEach((element) => observer.observe(element));

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      $("#terminal-input")?.focus();
    }
  });
});
