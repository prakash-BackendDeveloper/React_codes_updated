import React from "react";
import { MdOutlineDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";

const LineItem = ({ item, handleCheck, handleDelete, handleEdit }) => {
  return (
    <li className="item">
      <input
        type="checkbox"
        onChange={() => handleCheck(item.id)}
        checked={item.checked}
      />
      {item.item}
      <MdOutlineDelete onClick={() => handleDelete(item.id)} role="button" />
      <FaEdit onClick={() => handleEdit(item.id)} role="button" />
    </li>
  );
};

export default LineItem;
