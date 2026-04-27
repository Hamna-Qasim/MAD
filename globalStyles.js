import { StyleSheet } from "react-native";

const globalStyles = StyleSheet.create({
  // ------------------ General Container ------------------
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f2f2f2",
  },

  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  // ------------------ Text Styles ------------------
  title: {
    fontSize: 26,
    color: "rgb(255, 255, 255)",
    fontFamily: "Poppins-Bold",
    marginBottom: 15,
    textAlign: "center",
  },

  darkTitle: {
    color: "#ffffff",
  },

  text: {
    fontSize: 18,
    color: "rgba(4, 50, 13, 0.77)",
    fontFamily: "Poppins-Regular",
  },

  // ------------------ Buttons ------------------
  button: {
    width: "200%",
    backgroundColor: "rgba(197, 192, 189, 0.77)",
    paddingVertical: 14,
    borderRadius: 10,
    marginVertical: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontFamily: "Poppins-Bold",
  },

  // ------------------ Inputs ------------------
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ded6d6",
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    backgroundColor: "#ceb0b0",
    fontSize: 15,
    fontFamily: "Poppins-Regular",
  },

  // ------------------ Profile Screen ------------------
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 30,
  },

  displayContainer: {
    marginTop: 20,
    alignItems: "flex-start",
    width: "100",
  },

  // ------------------ Settings Screen ------------------
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "80%",
    marginVertical: 15,
  },

  colorContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 10,
  },

  colorBox: {
    width: 45,
    height: 45,
    margin: 6,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "#ccc",
  },

  selectedColorBox: {
    borderWidth: 3,
    borderColor: "#000",
  },

  // ------------------ Contact Page Icon Input ------------------
  iconInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "90%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5, // ensures icon fits vertically
    marginVertical: 10,
    backgroundColor: "#ffffff",
  },

  iconStyle: {
    marginRight: 10,
  },

  flexInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: "Poppins-Regular",
    paddingVertical: 0, // aligns text vertically with icon
  },
});

export default globalStyles;

