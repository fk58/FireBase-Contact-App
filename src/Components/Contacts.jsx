import { IoIosContact } from "react-icons/io";
import { TbEditCircle } from "react-icons/tb";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../Config/FireBase";

const Contacts = ({ contactDetails, editClicked, onDelete }) => {
  const deleteContact = async (id) => {
    try {
      await deleteDoc(doc(db, "Contacts", id));
      onDelete(); // Refresh contact list
    } catch (error) {
      console.error("Error deleting contact:", error);
    }
  };

  return (
    <div className="flex justify-between items-center px-2.5 h-[60px] bg-white my-4 rounded-2xl">
      <div className="flex gap-2.5">
        <IoIosContact className="text-5xl text-amber-600" />
        <div>
          <h6 className="font-medium">{contactDetails.name}</h6>
          <p className="font-normal">{contactDetails.email}</p>
        </div>
      </div>
      <div className="flex gap-1 items-center">
        <TbEditCircle
          className="text-5xl cursor-pointer"
          onClick={editClicked}
        />
        <MdOutlineDeleteOutline
          onClick={() => deleteContact(contactDetails.id)}
          className="text-5xl cursor-pointer"
        />
      </div>
    </div>
  );
};

export default Contacts;
