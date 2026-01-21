import React from "react";

import "./header_style.scss";

type HeaderProps = {
    todoCount: number;
};

const Header: React.FC<HeaderProps> = ({ todoCount }) => {
    return (
        <div className="header_container">
            <div className="header_title">
                ToDo list <strong>{todoCount}</strong> task(s)
            </div>
        </div>
    );
};

export default Header;
