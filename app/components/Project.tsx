import React from "react";

export type ProjectProps = {
  imageUrl: string;
};

const Project = ({ imageUrl }: ProjectProps) => {
  return (
    <div
      className="bg-green-gray-300 bg-center bg-cover rounded-md w-[350px] h-[300px]"
      style={{ backgroundImage: `url(${imageUrl})` }}
    ></div>
  );
};

export default Project;
