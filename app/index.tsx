import { router } from 'expo-router'
import { Button, Text, View } from 'react-native'

export default function HomeScreen() {
	return (
		<View>
			<Text>Home Screen</Text>
			<Button
				title="Перейти к авторизации"
				onPress={() => router.push('/auth')}
			/>
		</View>
	)
}
