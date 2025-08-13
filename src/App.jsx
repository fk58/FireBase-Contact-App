import Navbar from "./Components/Navbar";
import { CiCirclePlus } from "react-icons/ci";
import { IoSearch } from "react-icons/io5";
import Contacts from "./Components/Contacts";
import AddAndUpdateContact from "./Components/AddAndUpdateContact";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./Config/FireBase";

const App = () => {
  const [contacts, setContacts] = useState([]);
  const [allContacts, setAllContacts] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [modelOpen, setModelOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);

  const getContacts = async () => {
    try {
      const contactRef = collection(db, "Contacts");
      const snapshot = await getDocs(contactRef);
      const contactList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setContacts(contactList);
      setAllContacts(contactList);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  };

  useEffect(() => {
    getContacts();
  }, []);

  useEffect(() => {
    const filtered = allContacts.filter((val) =>
      val.name.toLowerCase().includes(searchValue.toLowerCase())
    );
    setContacts(filtered);
  }, [searchValue, allContacts]);

  const handleModelOpen = (param) => {
    setModelOpen(param === "ad" || param === "edit");
    if (param === "ad") {
      setSelectedContact(null);
    }
  };

  const handleEditClicked = (contact) => {
    setSelectedContact(contact);
    setModelOpen(true);
  };

  return (
    <div className="max-w-[460px] m-auto px-5">
      <Navbar />
      <div className="flex relative items-center gap-1.5 my-4">
        <IoSearch className="text-white text-2xl absolute top-3 left-2" />
        <input
          onChange={(e) => setSearchValue(e.target.value)}
          value={searchValue}
          type="text"
          placeholder="Search contacts"
          className="border bg-transparent border-white rounded-md h-10 flex-grow text-white pl-10"
        />
        <CiCirclePlus
          onClick={() => handleModelOpen("ad")}
          className="text-white text-5xl cursor-pointer"
        />
      </div>

      {contacts.map((item) => (
        <Contacts
          key={item.id}
          contactDetails={item}
          editClicked={() => handleEditClicked(item)}
          onDelete={getContacts}
        />
      ))}

      {modelOpen && (
        <AddAndUpdateContact
          showmodel={handleModelOpen}
          refreshContacts={getContacts}
          contactToEdit={selectedContact}
        />
      )}
    </div>
  );
};

export default App;
