import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Index() {
	const router = useRouter();

	return (
		<View
			style={{
				flex: 1,
				justifyContent: "center",
				alignItems: "center",
				paddingHorizontal: 24,
				backgroundColor: "#FFFFFF",
			}}
		>
			<Pressable
				onPress={() => router.push("/keyboard-avoiding-view-issue")}
				style={{
					backgroundColor: "#111827",
					paddingHorizontal: 24,
					paddingVertical: 14,
					borderRadius: 999,
				}}
			>
				<Text
					style={{
						color: "#FFFFFF",
						fontSize: 16,
						fontWeight: "600",
					}}
				>
					KeyboardAvoidingView issue
				</Text>
			</Pressable>
		</View>
	);
}
