import Model from "./Model";
import { Formik, Form, Field } from "formik";
import { db } from "../Config/FireBase";
import { addDoc, collection, updateDoc, doc } from "firebase/firestore";

const AddAndUpdateContact = ({ showmodel, refreshContacts, contactToEdit }) => {
  const isEditMode = contactToEdit && contactToEdit.id;

  const handleSubmit = async (values) => {
    try {
      if (isEditMode) {
        const contactRef = doc(db, "Contacts", contactToEdit.id);
        await updateDoc(contactRef, {
          name: values.name,
          email: values.email,
        });
      } else {
        const contactRef = collection(db, "Contacts");
        await addDoc(contactRef, {
          name: values.name,
          email: values.email,
        });
      }

      refreshContacts();
      showmodel("crose");
    } catch (error) {
      console.error("Error saving contact:", error);
    }
  };

  return (
    <Model model={showmodel}>
      <Formik
        initialValues={{
          name: contactToEdit?.name || "",
          email: contactToEdit?.email || "",
        }}
        enableReinitialize
        onSubmit={handleSubmit}
      >
        <Form className="flex flex-col gap-3">
          <div className="flex flex-col">
            <label htmlFor="name">Name</label>
            <Field name="name" className="border h-10 px-2" />
          </div>
          <div className="flex flex-col">
            <label htmlFor="email">Email</label>
            <Field name="email" className="border h-10 px-2" />
          </div>
          <button
            type="submit"
            className="border font-normal bg-amber-400 p-1 rounded-[4px] self-end"
          >
            {isEditMode ? "Update Contact" : "Add Contact"}
          </button>
        </Form>
      </Formik>
    </Model>
  );
};

export default AddAndUpdateContact;
