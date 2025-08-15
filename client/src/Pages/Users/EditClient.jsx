import { Close } from "@mui/icons-material";
import { TextField } from "@mui/material";
import { useEffect, useState } from "react";
import React from "react";
import { updateUser } from "../../redux/action/user";
import { useDispatch, useSelector } from "react-redux";
import { PiNotepad, PiXLight } from "react-icons/pi";
import { Divider, Dialog, DialogContent, DialogTitle, Slide, DialogActions } from "@mui/material";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const EditClient = ({ open, setOpen }) => {
  /////////////////////////////////////// VARIABLES ///////////////////////////////////////
  const dispatch = useDispatch();
  const { currentEmployee, isFetching, error } = useSelector((state) => state.user);
  const initialClientState = {
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    phone: "",
    city: "",
    CNIC: "",
  };

  const initialErrorState = {
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    phone: "",
    city: "",
    CNIC: "",
  };

  /////////////////////////////////////// STATES ///////////////////////////////////////
  const [clientData, setClientData] = useState(currentEmployee);
  const [errors, setErrors] = useState(initialErrorState);
  
  /////////////////////////////////////// USE EFFECT ///////////////////////////////////////
  useEffect(() => {
    setClientData(currentEmployee);
    setErrors(initialErrorState);
  }, [currentEmployee]);

  /////////////////////////////////////// FUNCTIONS ///////////////////////////////////////
  const validateField = (field, value) => {
    switch (field) {
      case 'firstName':
        return value.trim() === '' ? 'First Name is required' : '';
      case 'lastName':
        return value.trim() === '' ? 'Last Name is required' : '';
      case 'username':
        return value.trim() === '' ? 'Username is required' : '';
      case 'phone':
        return value.trim() === '' ? 'Phone is required' : !/^\d+$/.test(value) ? 'Phone must contain only numbers' : '';
      case 'email':
        return value.trim() !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Please enter a valid email address' : '';
      case 'city':
        return value.trim() === '' ? 'City is required' : '';
      case 'CNIC':
        return value.trim() === '' ? 'CNIC is required' : '';
      default:
        return '';
    }
  };

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    Object.keys(clientData).forEach(field => {
      if (field !== 'email') { // Email is optional
        const error = validateField(field, clientData[field]);
        newErrors[field] = error;
        if (error) isValid = false;
      } else {
        // Validate email only if it's not empty
        if (clientData[field].trim() !== '') {
          const error = validateField(field, clientData[field]);
          newErrors[field] = error;
          if (error) isValid = false;
        } else {
          newErrors[field] = '';
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      dispatch(updateUser(currentEmployee._id, clientData, clientData?.role));
      setClientData(initialClientState);
      setErrors(initialErrorState);
      setOpen(false);
    }
  };

  const handleInputChange = (field, value) => {
    setClientData((prevFilters) => ({ ...prevFilters, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleClose = () => {
    setOpen(false);
    setErrors(initialErrorState);
  };

  return (
    <Dialog
      scroll={"paper"}
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleClose}
      fullWidth="sm"
      maxWidth="sm"
      aria-describedby="alert-dialog-slide-description">
      <DialogTitle className="flex items-center justify-between">
        <div className="text-sky-400 font-primary">Edit Client</div>
        <div className="cursor-pointer" onClick={handleClose}>
          <PiXLight className="text-[25px]" />
        </div>
      </DialogTitle>
      <DialogContent>
        <div className="flex flex-col gap-2 p-3 text-gray-500 font-primary">
          <div className="text-xl flex justify-start items-center gap-2 font-normal">
            <PiNotepad size={23} />
            <span>Client Details</span>
          </div>
          <Divider />
          <table className="mt-4">
            <tr>
              <td className="pb-2 text-lg">First Name </td>
              <td className="pb-4">
                <TextField
                  size="small"
                  fullWidth
                  value={clientData?.firstName || ""}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  error={!!errors.firstName}
                />
                {errors.firstName && (
                  <div className="text-red-500 text-sm mt-1">{errors.firstName}</div>
                )}
              </td>
            </tr>
            <tr>
              <td className="pb-2 text-lg">Last Name </td>
              <td className="pb-4">
                <TextField
                  size="small"
                  fullWidth
                  value={clientData?.lastName || ""}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  error={!!errors.lastName}
                />
                {errors.lastName && (
                  <div className="text-red-500 text-sm mt-1">{errors.lastName}</div>
                )}
              </td>
            </tr>
            <tr>
              <td className="pb-2 text-lg">Username </td>
              <td className="pb-4">
                <TextField
                  size="small"
                  fullWidth
                  value={clientData?.username || ""}
                  onChange={(e) => handleInputChange("username", e.target.value)}
                  error={!!errors.username}
                />
                {errors.username && (
                  <div className="text-red-500 text-sm mt-1">{errors.username}</div>
                )}
              </td>
            </tr>
            <tr>
              <td className="pb-2 text-lg">Phone </td>
              <td className="pb-4">
                <TextField
                  type="number"
                  size="small"
                  value={clientData?.phone || ""}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  fullWidth
                  error={!!errors.phone}
                />
                {errors.phone && (
                  <div className="text-red-500 text-sm mt-1">{errors.phone}</div>
                )}
              </td>
            </tr>
            <tr>
              <td className="pb-2 text-lg">Email </td>
              <td className="pb-4">
                <TextField
                  size="small"
                  fullWidth
                  placeholder="Optional"
                  value={clientData?.email || ""}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  error={!!errors.email}
                />
                {errors.email && (
                  <div className="text-red-500 text-sm mt-1">{errors.email}</div>
                )}
              </td>
            </tr>
            <tr>
              <td className="pb-2 text-lg">City </td>
              <td className="pb-4">
                <TextField
                  size="small"
                  fullWidth
                  value={clientData?.city || ""}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  error={!!errors.city}
                />
                {errors.city && (
                  <div className="text-red-500 text-sm mt-1">{errors.city}</div>
                )}
              </td>
            </tr>
            <tr>
              <td className="pb-2 text-lg">CNIC </td>
              <td className="pb-4">
                <TextField
                  size="small"
                  fullWidth
                  value={clientData?.CNIC || ""}
                  onChange={(e) => handleInputChange("CNIC", e.target.value)}
                  error={!!errors.CNIC}
                />
                {errors.CNIC && (
                  <div className="text-red-500 text-sm mt-1">{errors.CNIC}</div>
                )}
              </td>
            </tr>
          </table>
        </div>
      </DialogContent>
      <DialogActions>
        <button
          onClick={handleClose}
          variant="contained"
          type="reset"
          className="bg-[#d7d7d7] px-4 py-2 rounded-lg text-gray-500 mt-4 hover:text-white hover:bg-[#6c757d] border-[2px] border-[#efeeee] hover:border-[#d7d7d7] font-thin transition-all">
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          variant="contained"
          className="bg-primary-red px-4 py-2 rounded-lg text-white mt-4 hover:bg-red-400 font-thin">
          {isFetching ? "Submitting..." : "Submit"}
        </button>
      </DialogActions>
    </Dialog>
  );
};

export default EditClient;
