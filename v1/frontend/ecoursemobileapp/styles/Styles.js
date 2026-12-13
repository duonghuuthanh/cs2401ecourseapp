import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        // alignItems: 'center',
        marginTop: 50
    },
    row: {
        flexDirection: 'row', 
        flexWrap: 'wrap'
    },
    subject: {
        fontSize: 30,
        color: 'red'
    },
    margin: {
        margin: 5
    },
    padding: {
        padding: 10
    },
    box: {
        width: 80,
        height: 80,
        borderRadius: 10
    }
})