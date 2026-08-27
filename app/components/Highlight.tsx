export type HighlightProps = {
  title: string;
  brief: string;
};

const Highlight = ({ title, brief }: HighlightProps) => {
  return (
    <div className="w-[320px] min-h-[100px] rounded-lg bg-white px-8 py-3 shadow-sm">
      <h1 className="bg-blue-500 text-white px-3 py-2 rounded-full w-fit text-sm font-semibold ">
        {title}
      </h1>
      <p className="text-sm text-black/65 px-3 mt-2">{brief}</p>
    </div>
  );
};

export default Highlight;
