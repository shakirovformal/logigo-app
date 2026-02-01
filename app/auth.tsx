import { COLORS } from '@/constants/ui'
import { router } from 'expo-router'
import React from 'react'
import {
	Button,
	Image,
	Pressable,
	StyleSheet,
	Text,
	TextInput,
	View
} from 'react-native'

const logoImg = '../assets/images/logo/logo.svg'

function LoginScreen() {
	const [text, onChangeText] = React.useState('Useless Text')
	const [number, onChangeNumber] = React.useState('')
	return (
		<View style={styles.container}>
			<View style={styles.main}>
				<Image
					style={styles.logo}
					source={require(logoImg)}
					alt="logotype"
				/>
				<Text style={styles.text}>Добро пожаловать</Text>
				<Text style={styles.textSecond}>
					Пожалуйста, введите данные для авторизации или
					зарегистрируйтесь
				</Text>
			</View>
			<View
				className="btn_wrapper"
				style={styles.btn_wrapper}
			>
				<Pressable
					style={styles.button}
					onPress={() => console.log('Нажата')}
				>
					<Image
						source={require('@/assets/images/user.svg')}
						style={styles.image}
						resizeMode="contain"
					/>
					<Text style={styles.textBtn}>Заказчик</Text>
				</Pressable>
				<Pressable
					style={styles.button}
					onPress={() => console.log('Нажата')}
				>
					<Image
						source={require('@/assets/images/delivery_truck.svg')}
						style={styles.image}
						resizeMode="contain"
					/>
					<Text style={styles.textBtn}>Курьер</Text>
				</Pressable>
			</View>
			<View style={styles.inputView}>
				<Text style={styles.textInput}>Телефон или почта</Text>
				<TextInput
					style={styles.input}
					onChangeText={onChangeNumber}
					placeholder="Введите телефон или почту"
				></TextInput>
			</View>
			<View style={styles.inputView}>
				<Text style={styles.textInput}>Пароль</Text>
				<TextInput
					style={styles.input}
					onChangeText={onChangeNumber}
					placeholder="Введите телефон или почту"
				></TextInput>
			</View>
			<Pressable style={styles.button_sign_in}>
				<Text style={styles.button_sign_in}>Войти</Text>
			</Pressable>
			<Button
				title="Войти"
				onPress={() => router.back()}
			/>
			<Button
				title="Назад"
				onPress={() => router.back()}
			/>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: COLORS.PRIMARY_BACKGROUND,
		flex: 1,
		alignItems: 'center'
	},
	main: {
		alignItems: 'center',
		marginTop: 150
	},
	logo: {
		// width: 100,
		// height: 100,
	},
	viewText: {
		flex: 1
	},
	text: {
		color: '#fff',
		fontSize: 25
	},
	textInput: {
		color: '#fff',
		fontSize: 16
	},
	textSecond: {
		color: '#fff',
		fontSize: 15,
		marginTop: 10,
		opacity: 0.5
	},
	btn_wrapper: {
		width: 388,
		height: 80,
		marginTop: 35,
		padding: 4,
		flexDirection: 'row',
		justifyContent: 'space-between',
		backgroundColor: COLORS.SECONDARY_BACKGROUND,
		borderRadius: 5
	},
	button: {
		// flexDirection: 'row', // изображение и текст в одну линию
		alignItems: 'center',
		padding: 12,
		backgroundColor: COLORS.PRIMARY_BACKGROUND,
		borderRadius: 8,
		width: 186
	},
	button_sign_in: {
		// flexDirection: 'row', // изображение и текст в одну линию
		color: "#fafafa",
		alignItems: 'center',
		padding: 12,
		backgroundColor: COLORS.PRIMARY_BACKGROUND,
		borderRadius: 8,
		width: 186
	},
	image: {
		width: 24,
		height: 24,
		marginRight: 8
	},
	textBtn: {
		color: '#fff',
		fontSize: 16,
		fontWeight: '500'
	},
	input: {
		borderColor: '#fafafa',
		color: '#fafafa',
		height: 56,
		borderWidth: 1,
		opacity: 0.5
	},
	inputView: {
		margin: 12
	}
})

export default LoginScreen
