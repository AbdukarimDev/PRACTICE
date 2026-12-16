'''OBJECTS
(1) What is object
(2) Iterable objects $ RANGE
(3) DICTIONARY
(4) Error handling
'''


import array # package/module
import math
from math import ceil, asin
print("======== What is object =======")
# And object has state and method properties
# Everything is object in Python!

print(type('Hello World!'))
print(type(100))
print(type(True))
print(type(array))
print(type(math))

#Paradigma > Functional Programming & OOP
#OOP 4 CONCEPTS > Abstraction \ Encapsulation \ Inheritence \ Polymorphism
result1 = math.ceil(97.7) # CALL
print("result:", result1)


result2 = ceil(98.7)
print("result2:", result2)