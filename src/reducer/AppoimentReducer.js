export const AppoimentsInitialState = {
  appoiments: [],
  myAppoiment: [],
  isPending: true,
  error: null,
};

export const AppoimentReducer = (state, action) => {
  switch (action.type) {
    case "SET_ITEMS":
      return { ...state, appoiments: action.payload, isPending: false };
    case "ADD_SERVICE":
      // console.log(action.payload.service);
      return {
        ...state,
        myAppoiment: {
          ...state.myAppoiment,
          servicio: action.payload.service,
          status: "New",
        },
        // myAppoiment: [action.payload],
      };
    case "ADD_STAFF":
      // console.log(action);
      return {
        ...state,
        myAppoiment: {
          ...state.myAppoiment,
          especialista: action.payload.specialist,
        },
      };
    case "ADD_FECHA":
      // console.log(action);
      return {
        ...state,
        myAppoiment: {
          ...state.myAppoiment,
          name: action.payload.name,
          telefono: action.payload.telefono,
          selectedDate: action.payload.selectedDate,
          selectedTime: action.payload.selectedTime,
          notes: action.payload.notes,
        },
      };

    case "ADD_APPOIMENT":
      console.log(action.payload.appoiment);
      const appoiment = action.payload.appoiment;
      return {
        ...state,
        appoiments: appoiment,
      };
    // return { ...state, appoiments: [...state.appoiments] };

    case "UPDATE_ITEM":
      // console.log(action);
      return {
        ...state,
        appoiments: state.appoiments.map((item) =>
          item.id === action.payload.id
            ? {
                ...item,
                PieceName: action.payload.formData.PieceName,
                price: action.payload.formData.price,
                year: action.payload.formData.year,
                details: action.payload.formData.details,
              }
            : item,
        ),
      };
    case "DELETE_ITEM":
      return {
        ...state,
        appoiments: state.appoiments.filter(
          (item) => item.id !== action.payload,
        ),
      };

    default:
      return state;
  }
};
