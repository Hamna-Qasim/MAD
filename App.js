// import React, { useState } from "react";
// import { View, Button } from "react-native";
// import Modal1 from "./frontend/Modal1";
// import Modal2 from "./frontend/Modal2";
// import Modal3 from "./frontend/Modal3";

// export default function App() {
//   const [visible, setVisible] = useState(false);

//   return (
//     <View
//       style={{
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//       }}
//     >
//       <Button title="Open Modal" onPress={() => setVisible(true)} />
// {/* 
//       <Modal1 visible={visible} setVisible={setVisible} /> */}

//       {/* <Modal2 visible={visible} setVisible={setVisible}/> */}
// {/* 
//       <Modal3 visible={visible} setVisible={setVisible} /> */}
//     </View>


//   );
// }


import React, {useState} from "react";
import { View, Button } from "react-native";
import Formik1 from "./frontend/Formik1";
import Formik2 from "./frontend/Formik2";
import Formik3 from "./frontend/Formik3";

//formik props
export default function App() {
    const [visible, setVisible] = useState(false);

  return (
    <View style={{ flex: 1, justifyContent: "center" ,  alignItems: "center"}}>
      
      {/* <Formik1
        onSubmitForm={(data) => {
          console.log("Form Data:", data);
        }}
      /> */}



       <Formik2
        onSubmitForm={(data) => {
          console.log("Form Data:", data);
        }}
      />

      
    {/* <Button
        title="Open Modal Form"
        onPress={() => setVisible(true)}
      />

      <Formik3 visible={visible} setVisible={setVisible} /> */}

    </View>
  );
}