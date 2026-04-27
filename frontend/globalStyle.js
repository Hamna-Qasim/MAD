import { StyleSheet } from "react-native";

export const globalStyle = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  modalBox: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 16,
    width: 280,
    alignItems: "center",

  

    // shadow (Android)
    elevation: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },

  buttonSpacing: {
    marginTop: 12,
  },

  buttonRow: {
    width: "100%",
    marginTop: 10,
  },
});