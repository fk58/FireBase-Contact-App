import React from "react";
import { createPortal } from "react-dom";
import { RxCross2 } from "react-icons/rx";

const Model = ({ model, children }) => {
  return createPortal(
    <>
      <div className="fixed top-1/2 left-1/2 z-50 bg-white max-w-[90%] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-md p-4">
        <div className="flex justify-end">
          <RxCross2
            onClick={() => model("crose")}
            className="text-2xl cursor-pointer"
          />
        </div>
        {children}
      </div>
      <div className="fixed top-0 left-0 h-screen w-screen backdrop-blur z-40" />
    </>,
    document.getElementById("model-root")
  );
};

export default Model;
