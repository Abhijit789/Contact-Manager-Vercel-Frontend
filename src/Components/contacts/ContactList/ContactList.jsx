
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import Spinner from '../../Spinner/Spinner';
import { ContactServices } from '../../ContactServices/ContactServices';

const ContactList = () => {
  const { contactId } = useParams();

  const [query, setQuery] = useState({
    text: ''
  });

  const [state, setState] = useState({
    loading: false,
    contacts: [],
    filteredContact: [],
    errorMessage: ''
  });

  // Fetch all contacts
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setState(prevState => ({
          ...prevState,
          loading: true,
          errorMessage: ''
        }));

        const response = await ContactServices.getAllContacts();

        setState(prevState => ({
          ...prevState,
          loading: false,
          contacts: response.data,
          filteredContact: response.data,
          errorMessage: ''
        }));

      } catch (error) {
        setState(prevState => ({
          ...prevState,
          loading: false,
          errorMessage: error.message
        }));

        alert('Data is not found!');
      }
    };

    fetchContacts();
  }, [contactId]);

  // Delete contact
  const clickDelete = async (contactId) => {
    try {
      setState(prevState => ({
        ...prevState,
        loading: true
      }));

      await ContactServices.deleteContact(contactId);

      const response = await ContactServices.getAllContacts();

      setState(prevState => {
        const updatedContacts = response.data;
        const filteredContacts = query.text
          ? updatedContacts.filter(contact =>
              contact.name.toLowerCase().includes(query.text.toLowerCase())
            )
          : updatedContacts;

        return {
          ...prevState,
          loading: false,
          contacts: updatedContacts,
          filteredContact: filteredContacts,
          errorMessage: ''
        };
      });

    } catch (error) {
      setState(prevState => ({
        ...prevState,
        loading: false,
        errorMessage: error.message
      }));

      alert('Unable to delete contact!');
    }
  };

  // Search contact
  const searchContact = (event) => {
    const searchText = event.target.value;

    setQuery(prevQuery => ({
      ...prevQuery,
      text: searchText
    }));

    const filteredContacts = state.contacts.filter(contact =>
      contact.name.toLowerCase().includes(searchText.toLowerCase())
    );

    setState(prevState => ({
      ...prevState,
      filteredContact: filteredContacts
    }));
  };

  const { loading, filteredContact } = state;

  return (
    <div>
      <React.Fragment>

        <section className="contact-search p-3">
          <div className="container">
            <div className="grid">

              <div className="row">
                <div className="col">
                  <p className="h3">
                    Contact Manager
                    <Link
                      className="btn btn-primary ms-2"
                      to="/contacts/add"
                    >
                      <i className="fa fa-plus-circle me-2" />
                      Add
                    </Link>
                  </p>

                  <p className="fst-italic">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Error neque illo pariatur tenetur cupiditate quos commodi
                    vitae optio at. Tenetur, suscipit officia? Reprehenderit
                    recusandae adipisci repellendus facere, nulla dignissimos
                    tempore.
                  </p>
                </div>
              </div>

              {/* Search */}
              <div className="row">
                <div className="col-md-6">
                  <form
                    className="row"
                    onSubmit={event => event.preventDefault()}
                  >
                    <div className="col-md-8">
                      <div className="mb-2">
                        <input
                          type="text"
                          name="text"
                          value={query.text}
                          onChange={searchContact}
                          className="form-control"
                          placeholder="Search Name"
                        />
                      </div>
                    </div>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Contact List */}
        {loading ? (
          <Spinner />
        ) : (
          <section className="contact-list">
            <div className="container">
              <div className="row">

                {filteredContact.length > 0 ? (
                  filteredContact.map(contact => (
                    <div className="col-md-6" key={contact.id}>
                      <div className="card my-2">
                        <div className="card-body">
                          <div className="row d-flex align-items-center">

                            <div className="col-md-4 d-flex justify-content-md-center flex-wrap">
                              <img
                                src={contact.photo}
                                alt={contact.name}
                                className="contact-img"
                              />
                            </div>

                            <div className="col-md-7">
                              <ul className="list-group">
                                <li className="list-group-item list-group-item-action">
                                  Name : <span className="fw-bold">{contact.name}</span>
                                </li>

                                <li className="list-group-item list-group-item-action">
                                  Contact : <span className="fw-bold">{contact.mobile}</span>
                                </li>

                                <li className="list-group-item list-group-item-action">
                                  Email : <span className="fw-bold">{contact.email}</span>
                                </li>
                              </ul>
                            </div>

                            <div className="col-md-1 d-flex flex-column align-items-center">

                              <Link
                                to={`/contacts/view/${contact.id}`}
                                className="btn btn-warning my-1"
                              >
                                <i className="fa fa-eye" />
                              </Link>

                              <Link
                                to={`/contacts/edit/${contact.id}`}
                                className="btn btn-primary my-1"
                              >
                                <i className="fa fa-pen" />
                              </Link>

                              <button
                                className="btn btn-danger my-1"
                                onClick={() => clickDelete(contact.id)}
                              >
                                <i className="fa fa-trash" />
                              </button>

                            </div>

                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-12">
                    <p className="text-center">
                      No contacts found!
                    </p>
                  </div>
                )}

              </div>
            </div>
          </section>
        )}

      </React.Fragment>
    </div>
  );
};

export default ContactList;
