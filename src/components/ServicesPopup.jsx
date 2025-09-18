import { Dialog } from "@headlessui/react";
import Link from "next/link";

export default function ServicesPopup({ isOpen, onClose }) {
  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed inset-0 z-50">
      <div className="md:fixed mt-10 md:mt-0 top-[100px] inset-x-0 flex justify-center px-4 md:px-0">
        <Dialog.Panel
          className="relative w-full max-w-[85%] bg-[#191F2C] text-white rounded-2xl p-6 md:p-8
          shadow-[0_0_6px_2px_rgba(255,255,255,0.5)]"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:text-gray-400"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Popup Content */}
          <h2 className="text-3xl font-bold mb-8 mt-8 md:text-center">
            Our Services
          </h2>

          {/* Scrollable Content */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-10 gap-0 md:gap-16 max-h-[calc(100vh-200px)] overflow-y-auto">
            {/* Left Column */}
            <div className="w-full md:w-1/2 flex flex-col space-y-4 md:items-end md:text-right items-start text-left">
              <Link
                href="/services/solution-architecture"
                className="hover:text-gray-300"
              >
                Solution Architecture Design Service
              </Link>
              <Link
                href="/services/consultancy"
                className="hover:text-gray-300"
              >
                Business, Process & IT Consultancy
              </Link>
              <Link
                href="/services/risk-management"
                className="hover:text-gray-300"
              >
                Risk Management Consultancy
              </Link>
              <Link
                href="/services/process-audit"
                className="hover:text-gray-300"
              >
                Process Audit Support Services
              </Link>
            </div>

            {/* Right Column */}
            <div className="w-full md:w-1/2 flex flex-col space-y-4 md:items-start md:text-left items-start text-left mt-4 md:mt-0">
              <Link
                href="/services/second-party-audit"
                className="hover:text-gray-300"
              >
                Second Party Audit Services
              </Link>
              <Link href="/services/cmmi-iso" className="hover:text-gray-300">
                CMMI & ISO (9001, 2700) Implementation Support Services
              </Link>
              <Link
                href="/services/skill-development"
                className="hover:text-gray-300"
              >
                Professional Skill Development
              </Link>
            </div>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
