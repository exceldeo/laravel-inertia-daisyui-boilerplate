import React from "react";

import cx from "@/helper/cx";

const Card = ({ children, className }) => {
    return (
        <div
            className={cx(
                "relative bg-white/25 backdrop-blur-sm rounded-lg shadow-white p-6 border-white",
                className ?? ""
            )}
        >
            {children}
        </div>
    );
};

export default Card;
