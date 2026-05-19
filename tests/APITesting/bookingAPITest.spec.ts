import { test, expect, request } from '@playwright/test'
import pet from '../../testData/pet.json'
import updatepet from '../../testData/updatepet.json'

test.describe('API testing - CRUD methods', ()=> {
 //   let baseURL = "https://restful-booker.herokuapp.com"
    test('Fetch all bookings', async({request})=> {
        const response = await request.get('/booking')
        const resStatus = response.status()
        console.log(resStatus)
        expect(response.status()).toBe(200)
        expect(response.ok()).toBeTruthy()
        const headers = response.headers()
        console.log('Headers.....',headers['content-type'])
        expect(headers['content-type']).toEqual('application/json; charset=utf-8')
        const jsonData = await response.json()
        console.log('JSON data list....',jsonData)

    })

       test('Fetch pet details', async({request})=> {
        const response = await request.get('https://petstore.swagger.io/v2/pet/548661')
        const resStatus = response.status()
        console.log(resStatus)
        expect(response.status()).toBe(200)
        expect(response.ok()).toBeTruthy()
        const headers = response.headers()
        console.log('Headers.....',headers['content-type'])

        expect(headers['content-type']).toEqual('application/json')
        const jsonData = await response.json()
        console.log('JSON data list....',jsonData)
        expect(jsonData.category.name).toBe('kangs name')
        expect(jsonData.tags[0].name).toBe('kangs tag 548661')

    })

    test('Create a new pet', async({request})=> {
        const response = await request.post('https://petstore.swagger.io/v2/pet',
            {
                headers: {
                    'accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                data: pet                
            })
        console.log(response.status())
        const jsonData = await response.json()
        console.log('JSON data list....',jsonData)
        expect(response.status()).toBe(200)
        expect(jsonData.name).toBe('doggie')
        expect(jsonData.tags[0].name).toBe('husky')
        expect(jsonData.tags[1].name).toBe('golden')
        expect(jsonData).toHaveProperty('name', 'doggie')
        expect(jsonData.status).toContain('available')

    })


     test('Update pet details', async({request})=> {
        const response = await request.put('https://petstore.swagger.io/v2/pet',
            {
                headers: {
                    'accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                data: updatepet                
            })
        console.log(response.status())
        const jsonData = await response.json()
        console.log('JSON data list....',jsonData)
        expect(response.status()).toBe(200)
     //   expect(jsonData.name).toBe('doggie')
     //   expect(jsonData.tags[0].name).toBe('husky')
        expect(jsonData.tags[1].name).toBe('golden')
        expect(jsonData).toHaveProperty('name', 'rocky')
     //   expect(jsonData.status).toContain('available')

    })

    test('Generate a token', async({request})=> {
        let strToken: string
        const response = await request.post('/auth',
            {
                headers: {
                    'Content-Type': 'application/json'
                },
                data: {
                    "username": "admin",
                    "password": "password123"
                }                
            })
            const resStatus = response.status()
            const jsonData = await response.json()
            console.log('Token generated......',jsonData.token)
            strToken = jsonData.token
            const delResponse = await request.delete('/booking/81',{
                headers:  {
                    'Content-type': 'application/json',
                    'Cookie': 'token='+strToken
                }
            })
            console.log(delResponse.status())
    })

        test('Fetch all users', async({request})=> {
        const response = await request.post('https://petstore.swagger.io/v2/pet',
            {
                headers: {
                    'Content-Type': 'application/json'
                },
                data: {
                    "username": "admin",
                    "password": "password123"
                }                
            })
            const resStatus = response.status()
            const jsonData = await response.json()
            console.log('Token generated......',jsonData.token)
            const delResponse = await request.delete('/booking/81',{
                headers:  {
                    'Content-type': 'application/json',
                }
            })
            console.log(delResponse.status())
    })


})