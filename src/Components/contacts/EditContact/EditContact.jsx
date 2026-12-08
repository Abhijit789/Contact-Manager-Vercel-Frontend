
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import { ContactServices } from '../../ContactServices/ContactServices';
import Spinner from '../../Spinner/Spinner';

const EditContact = () => {
  const navigate = useNavigate();
  const { contactId } = useParams();

  const [state, setState] = useState({
    loading: false,
    contact: {
      name: '',
      photo: '',
      mobile: '',
      email: '',
      title: '',
      company: '',
      groupId: ''
    },
    groups: [],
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
          contact: response.data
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

  // Handle input changes
  const updateInput = (event) => {
    const { name, value } = event.target;

    setState(prevState => ({
      ...prevState,
      contact: {
        ...prevState.contact,
        [name]: value
      }
    }));
  };

  // Submit updated contact
  const submitForm = async (event) => {
    event.preventDefault();

    try {
      setState(prevState => ({
        ...prevState,
        loading: true,
        errorMessage: ''
      }));

      await ContactServices.updateContact(state.contact, contactId);

      setState(prevState => ({
        ...prevState,
        loading: false
      }));

      navigate('/contacts/list', { replace: true });

    } catch (error) {
      setState(prevState => ({
        ...prevState,
        loading: false,
        errorMessage: error.message
      }));

      alert('Unable to update contact!');
    }
  };

  const { loading, contact } = state;

  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <React.Fragment>
          <section className="edit-contact">
            <div className="container p-3">

              <div className="row">
                <p className="fw-bold h4 text-primary">
                  Edit Contact
                </p>

                <p className="fst-italic">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Ipsa ullam tenetur voluptate dolore, molestias sequi
                  exercitationem necessitatibus. Dolores perferendis sunt,
                  ut nostrum quas dolorem incidunt molestiae deserunt
                  ratione, id quibusdam.
                </p>
              </div>

              <div className="row d-flex align-items-center">

                <div className="col-md-4">
                  <form onSubmit={submitForm}>

                    <div className="mb-2">
                      <input
                        type="text"
                        name="name"
                        onChange={updateInput}
                        value={contact.name || ''}
                        placeholder="Name"
                        className="form-control"
                      />
                    </div>

                    <div className="mb-2">
                      <input
                        type="text"
                        name="photo"
                        onChange={updateInput}
                        value={contact.photo || ''}
                        placeholder="Photo Url"
                        className="form-control"
                      />
                    </div>

                    <div className="mb-2">
                      <input
                        type="number"
                        name="mobile"
                        onChange={updateInput}
                        value={contact.mobile || ''}
                        placeholder="Mobile"
                        className="form-control"
                      />
                    </div>

                    <div className="mb-2">
                      <input
                        type="email"
                        name="email"
                        onChange={updateInput}
                        value={contact.email || ''}
                        placeholder="Email"
                        className="form-control"
                      />
                    </div>

                    <div className="mb-2">
                      <input
                        type="text"
                        name="company"
                        onChange={updateInput}
                        value={contact.company || ''}
                        placeholder="Company Name"
                        className="form-control"
                      />
                    </div>

                    <div className="mb-2">
                      <input
                        type="text"
                        name="title"
                        onChange={updateInput}
                        value={contact.title || ''}
                        placeholder="Title"
                        className="form-control"
                      />
                    </div>

                    <div className="mb-2">
                      <input
                        type="text"
                        name="groupId"
                        onChange={updateInput}
                        value={contact.groupId || ''}
                        placeholder="Company Group"
                        className="form-control"
                      />
                    </div>

                    <div className="mb-2">
                      <input
                        type="submit"
                        value="Update"
                        className="btn btn-primary"
                      />

                      <Link
                        to="/"
                        className="btn btn-danger ms-2"
                      >
                        Cancel
                      </Link>
                    </div>

                  </form>
                </div>

                <div className="col-md-8">
                  <img
                    src={contact.photo}
                    alt={contact.name || 'Contact'}
                    className="img-fluid contact-img"
                  />
                </div>

              </div>
            </div>
          </section>
        </React.Fragment>
      )}
    </>
  );
};

export default EditContact;
