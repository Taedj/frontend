// Portfolio.tsx
"use client";
import { useEffect, useState } from "react";
import Masonry from "react-masonry-css";
import Image from "next/image";
import Modal from "react-modal";
import { motion } from "framer-motion";
import useWorks, { PortfolioItem } from "../../hooks/useWorks";
import BackgroundText from "../BackgroundText/BackgroundText";
import CategoriesSelector from "./CategoriesSelector";
import JobModel from "./JobModel";
import "./Portfolio.css";


import clientLogger from "../../lib/clientLogger";


const breakpointColumnsObj = {
  default: 3, // 3 columns by default
  1100: 2, // 2 columns at 1100px
  700: 1, // 1 column at 700px
};

export interface ServiceItem {
  category: string;
}

interface Props {
  handleModalOpen: (open: boolean) => void;
}

const Potfolio = ({ handleModalOpen }: Props) => {
  const { data, isLoading } = useWorks();
  const [category, setCategory] = useState("All");
  const [open, setOpen] = useState(false);
  const [selectedWork, setSelectedWork] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      clientLogger.info(`job page popup`);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  const selectedData =
    category === "All"
      ? data
      : data?.filter((item) => item.service.category === category);

  // Array of varied heights to simulate a masonry layout for the skeletons
  const skeletonHeights = ["h-[220px]", "h-[340px]", "h-[280px]", "h-[300px]", "h-[240px]", "h-[320px]"];

  return (
    <div id="Portfolio" className="py-29 px-0 bg-bg-less-dark">
      <div className="max-w-[1224px] mx-auto w-full">
        <BackgroundText backgroundText="PORTFOLIO" innerText="My Work" />
        <CategoriesSelector categoryHandler={setCategory} />
        {/* Responsive padding wrapper (keeps same DOM structure) */}
        <div className="py-0 px-6 sm:px-10 md:px-12 lg:px-20">
          <Masonry
            breakpointCols={breakpointColumnsObj}
            className="masonry-grid"
            columnClassName="masonry-grid_column"
          >
            {isLoading ? (
              skeletonHeights.map((heightClass, index) => (
                <div
                  key={`skeleton-${index}`}
                  className={`portfolio-skeleton ${heightClass}`}
                />
              ))
            ) : (
              selectedData?.map((work, index) => (
                <motion.div
                  key={work.id}
                  role="button"
                  tabIndex={0}
                  className="masonry-item"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => {
                    setOpen(true);
                    handleModalOpen(true);
                    setSelectedWork(work);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpen(true);
                      handleModalOpen(true);
                      setSelectedWork(work);
                    }
                  }}
                >
                  {work.images && work.images.length > 0 ? (
                    <Image
                      src={work.images[0].image}
                      width={500}
                      height={300}
                      alt={work.title || `Portfolio item ${work.id}`}
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-60 bg-[#1a1f26] border border-white/10 rounded-lg flex flex-col items-center justify-center p-6 text-center">
                      <span className="text-lg font-bold text-white">{work.title}</span>
                      <span className="text-sm text-primary mt-1">{work.service?.category}</span>
                    </div>
                  )}
                  <div className="overlay">
                    <h3>{work.title}</h3>
                    <span className="view-button">View</span>
                  </div>
                </motion.div>
              ))
            )}

            {/* Modal preserved inside Masonry exactly like your original */}
            <Modal
              isOpen={open}
              style={{
                overlay: {
                  backgroundColor: "rgba(17, 20, 24, 0.8)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  zIndex: 10000,
                },
                content: {
                  backgroundColor: "transparent",
                  border: "none",
                  padding: "0",
                  inset: "50% auto auto 50%",
                  transform: "translate(-50%, -50%)",
                  width: "fit-content",
                  height: "fit-content",
                  zIndex: 10000,
                  overflow: "visible",
                },
              }}
              htmlOpenClassName="modal-open"
              shouldCloseOnOverlayClick={true}
              onRequestClose={() => {
                setOpen(false);
                handleModalOpen(false);
              }}
            >
              {selectedWork && (
                <JobModel
                  onClose={() => {
                    setOpen(false);
                    handleModalOpen(false);
                  }}
                  title={selectedWork.title}
                  category={selectedWork.service.category}
                  description={selectedWork.description}
                  images={selectedWork.images.map((img) => img.image)}
                  videos={selectedWork.videos ? selectedWork.videos.map((vid) => vid.video_url) : []}
                  technologies={selectedWork.technologies}
                  projectUrl={selectedWork.project_url}
                  sourceCodeUrl={selectedWork.source_code_url}
                />
              )}
            </Modal>
          </Masonry>
        </div>
      </div>
    </div>
  );
};

export default Potfolio;
