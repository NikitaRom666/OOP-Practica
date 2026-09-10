# Варіант 1
n = 29
f = 0.1
a = 45
b = 30
c = -12.5

digits = "0123456789ABCDEF"

print("Завдання 1-2")

def to_base(num, base):
    res = []
    val = num
    print(f"Переведення {num} в систему з основою {base}:")
    while val > 0:
        rem = val % base
        print(f"  {val} / {base} = {val // base}, залишок {rem} ({digits[rem]})")
        res.append(digits[rem])
        val //= base
    return "".join(reversed(res))

for base in [2, 8, 16]:
    ans = to_base(n, base)
    print(f"Результат ({base}): {ans}\n")

print(f"Переведення дробу {f} в двійкову:")
frac_val = f
frac_bits = []
for i in range(6):
    frac_val *= 2
    bit = int(frac_val)
    frac_bits.append(str(bit))
    print(f"  крок {i + 1}: {frac_val:.4f} -> ціла частина {bit}")
    frac_val -= bit

print(f"Результат F (6 знаків): 0.{''.join(frac_bits)}\n")

print("Завдання 3")

def to_bin8(x):
    if x < 0:
        x = (1 << 8) + x
    return bin(x & 0xFF)[2:].zfill(8)

bin_a = to_bin8(a)
bin_b = to_bin8(b)
sum_val = a + b
bin_sum = to_bin8(sum_val)
overflow = not (-128 <= sum_val <= 127)

print(f"A ({a}) = {bin_a}")
print(f"B ({b}) = {bin_b}")
print(f"Сума в двійковому = {bin_sum}")
print(f"Сума в десятковому = {sum_val}")
print(f"Переповнення: {'так' if overflow else 'ні'}\n")

print("Завдання 4")
sign = "1" if c < 0 else "0"
val_c = abs(c)

exp = 0
while val_c >= 2:
    val_c /= 2
    exp += 1
while val_c < 1:
    val_c *= 2
    exp -= 1

biased_exp = exp + 127
exp_bin = bin(biased_exp)[2:].zfill(8)

m_val = val_c - 1
mantissa = []
for _ in range(23):
    m_val *= 2
    b_bit = int(m_val)
    mantissa.append(str(b_bit))
    m_val -= b_bit

ieee_str = sign + exp_bin + "".join(mantissa)

print(f"Число: {c}")
print(f"Знак: {sign}")
print(f"Порядок: {exp} + 127 = {biased_exp} ({exp_bin})")
print(f"Мантиса: {''.join(mantissa)}")
print(f"IEEE 754: {ieee_str}\n")

print("Завдання 5")
x1, x2 = 0.1, 0.2
res = x1 + x2
print(f"{x1} + {x2} = {res}")
print(f"{x1} + {x2} == 0.3 : {res == 0.3}")
print(f"Похибка: {res - 0.3}")
