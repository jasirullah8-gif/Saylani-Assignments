ChildAge_1 = int(input("Enter the age of the first child: "))
ChildAge_2 = int(input("Enter the age of the second child: "))
ChildHeight = int(input("Enter the height of the child: "))
ChildToys = int(input("Enter the toys the child has: "))
ChildLuckyNumber = int(input("Enter the child's lucky number: "))
SecretCode = int(input("Enter the secret code: "))
ChildAge = int(input("Enter the age of the child: "))
FavoriteNumber = int(input("Enter the favorite number: "))

if ChildAge_1 >= 10:
    print("You can go to the big games!")

if ChildAge_2 < 5:
    print("Ask your parents to come with you.")

if ChildHeight >= 120:
    print("You can ride the roller coaster!")

if ChildToys <= 10:
    print("Your toy box has enough space.")

if ChildLuckyNumber == 7:
    print("Lucky number matched!")

if SecretCode == 1234:
    print("Correct code!")

if ChildAge != 8:
    print("You are not 8 years old.")

if FavoriteNumber != 5:
    print("Favorite number is not exactly 5.")