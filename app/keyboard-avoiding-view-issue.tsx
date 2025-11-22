import { useHeaderHeight } from "@react-navigation/elements";
import { useState } from "react";
import {
	Keyboard,
	Platform,
	Pressable,
	StyleSheet,
	Text,
	TextInput,
	View,
} from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";

export default function KeyboardAvoidingViewIssueScreen() {
	const [feedback, setFeedback] = useState("");
	const headerHeight = useHeaderHeight();

	return (
		<Pressable style={styles.screen} onPress={Keyboard.dismiss}>
			<KeyboardAvoidingView
				behavior="padding"
				keyboardVerticalOffset={Platform.OS === "ios" ? headerHeight : 0}
				style={{ flex: 1 }}
			>
				<View style={styles.content}>
					<View>
						<Text style={styles.title}>
							Help us shape upcoming features—what would make your experience
							better?
						</Text>
						<Text style={styles.subtitle}>
							Tell us the idea so we can prioritize it for future releases.
						</Text>
					</View>

					<View style={styles.form}>
						<TextInput
							autoFocus={true}
							value={feedback}
							onChangeText={setFeedback}
							multiline
							placeholder="Your feedback..."
							placeholderTextColor="#A3A3A3"
							textAlignVertical="top"
							style={styles.input}
						/>

						<Pressable
							style={styles.submitButton}
							onPress={() => {
								alert("Thank you for your feedback!");
								Keyboard.dismiss();
							}}
						>
							<Text style={styles.submitButtonText}>Submit</Text>
						</Pressable>
					</View>
				</View>
			</KeyboardAvoidingView>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: "#FFFFFF",
	},
	content: {
		flex: 1,
		paddingHorizontal: 24,
		justifyContent: "center",
		gap: 16,
	},
	title: {
		fontSize: 20,
		fontWeight: "600",
		color: "#111827",
		lineHeight: 28,
	},
	subtitle: {
		marginTop: 8,
		fontSize: 14,
		color: "#6B7280",
	},
	form: {
		gap: 16,
	},
	input: {
		minHeight: 140,
		borderRadius: 12,
		borderWidth: 1,
		borderColor: "#E5E7EB",
		paddingHorizontal: 16,
		paddingVertical: 12,
		fontSize: 16,
		color: "#111827",
	},
	submitButton: {
		height: 56,
		borderRadius: 28,
		backgroundColor: "#000000",
		alignItems: "center",
		justifyContent: "center",
	},
	submitButtonText: {
		fontSize: 18,
		color: "#FFFFFF",
		fontWeight: "600",
	},
});
