
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { ContactServices } from '../../ContactServices/ContactServices';
import Spinner from '../../Spinner/Spinner';

const ViewContact = () => {
  const { contactId } = useParams();

  const [state, setState] = useState({
    loading: false,
    contact: {},
    errorMessage: ''
  });

  // Fetch contact details
  useEffect(() => {
    const fetchContact = async () => {
      try {
        setState(prevState => ({
          ...prevState,
          loading: true,
          errorMessage: ''
        }));

        const response = await ContactServices.getContact(contactId);

        setState(prevState => ({
          ...prevState,
          loading: false,
          contact: response.data,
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

    fetchContact();
  }, [contactId]);

  const { loading, contact } = state;

  return (
    <div>
      <section className="view-contact">
        <div className="container p-3">
          <div className="row">
            <p className="h4 text-warning">
              View Contact
            </p>

            <p className="fst-italic">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Quas ad porro vitae, laudantium eveniet qui ut unde debitis
              aspernatur nobis nisi, ea sequi adipisci? Consectetur maxime
              consequatur quae beatae odit.
            </p>
          </div>
        </div>
      </section>

      {loading ? (
        <Spinner />
      ) : (
        <React.Fragment>
          {Object.keys(contact).length > 0 && (
            <section className="view-contact my-3">
              <div className="container align-items-center">

                <div className="row">
                  <div className="col-md-4 my-3">
                    <img
                      src={contact.photo}
                      className="img-fluid contact-img"
                      alt={contact.name || 'Contact'}
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <ul className="list-group">

                      <li className="list-group-item list-group-item-action">
                        Name:
                        <span className="fw-bold ms-1">
                          {contact.name}
                        </span>
                      </li>

                      <li className="list-group-item list-group-item-action">
                        Email:
                        <span className="fw-bold ms-1">
                          {contact.email}
                        </span>
                      </li>

                      <li className="list-group-item list-group-item-action">
                        Contact:
                        <span className="fw-bold ms-1">
                          {contact.mobile}
                        </span>
                      </li>

                      <li className="list-group-item list-group-item-action">
                        Company:
                        <span className="fw-bold ms-1">
                          {contact.company}
                        </span>
                      </li>

                      <li className="list-group-item list-group-item-action">
                        Title:
                        <span className="fw-bold ms-1">
                          {contact.title}
                        </span>
                      </li>

                      <li className="list-group-item list-group-item-action">
                        Group:
                        <span className="fw-bold ms-1">
                          {contact.groupId}
                        </span>
                      </li>

                    </ul>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-2">
                    <Link
                      className="btn btn-warning my-2"
                      to="/contacts/list"
                    >
                      Back
                    </Link>
                  </div>
                </div>

              </div>
            </section>
          )}
        </React.Fragment>
      )}
    </div>
  );
};

export default ViewContact;
