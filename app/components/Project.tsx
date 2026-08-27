import React from "react";

export type ProjectProps = {
  imageUrl: string;
};

const Project = ({ imageUrl }: ProjectProps) => {
  return (
    <div
      className="bg-green-gray-300 bg-center bg-cover shadow-blue-500/30 md:w-[350px] md:h-[270px] w-[290px] h-[200px] rounded-xl shadow-md hover:scale-105 transition-all duration-300 ease-in-out"
      style={{ backgroundImage: `url(${imageUrl})` }}
    ></div>
  );
};

export default Project;
