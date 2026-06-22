import {
  IconBrandLinkedin,
  IconMail,
  IconBrandGithub,
} from "@tabler/icons-react";
import { personal } from "@/data/personal";

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-white">
            Zakario Lesrahmanto
          </p>
          <p className="text-xs text-gray-500 mt-0.5">Lead Mobile Developer</p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-cyan-400 transition-colors"
            aria-label="LinkedIn"
          >
            <IconBrandLinkedin size={20} />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="text-gray-500 hover:text-cyan-400 transition-colors"
            aria-label="Email"
          >
            <IconMail size={20} />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-cyan-400 transition-colors"
            aria-label="GitHub"
          >
            <IconBrandGithub size={20} />
          </a>
        </div>

        <p className="text-xs text-gray-600">
          © {new Date().getFullYear()} Zakario Lesrahmanto
        </p>
      </div>
    </footer>
  );
}
