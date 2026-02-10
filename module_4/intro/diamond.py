n = 8

# Top part (increasing stars from 1 to n)
for i in range(1, n+1):
    # Print spaces to center the stars
    for j in range(n-i):
        print(" ", end="")
    # Print stars in increasing odd numbers
    for j in range(2*i - 1):
        print("*", end="")
    print()

# Bottom part (decreasing stars from n-1 to 1)
for i in range(n-1, 0, -1):
    # Print spaces to center the stars
    for j in range(n-i):
        print(" ", end="")
    # Print stars in decreasing odd numbers
    for j in range(2*i - 1):
        print("*", end="")
    print()

