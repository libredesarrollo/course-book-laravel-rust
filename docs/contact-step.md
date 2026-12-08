# `Contact/General/Step.tsx` explicado (viniendo de Vue)

Este componente es el “wizard” de contacto. Renderiza el paso actual (1, 2/2.5, 3 o 4) y los formularios de cada paso.

Archivo: `resources/js/pages/Contact/General/Step.tsx`

## 1) Props (lo que recibe del backend/Inertia)

```tsx
interface Props {
    contactGeneral?: ContactGeneral;
    step: number;
}

export default function Step({ contactGeneral, step: serverStep }: Props) {
```

### Equivalente mental en Vue
En Vue sería parecido a:

```ts
const props = defineProps<{
  contactGeneral?: ContactGeneral;
  step: number;
}>();
```

### ¿Qué es `step: serverStep`?
Eso es **destructuring + renombre** (JavaScript, no algo exclusivo de React).

- El prop que llega se llama `step`.
- Dentro del componente lo renombramos a `serverStep` para dejar claro que ese valor viene del servidor.

Es equivalente a:

```ts
const serverStep = props.step;
const contactGeneral = props.contactGeneral;
```

Lo llamamos `serverStep` porque después vamos a tener otro `step` “efectivo” en pantalla (que puede ser un override local cuando el usuario pulsa Back).

## 2) Estado local con `useState`

```tsx
const [localStep, setLocalStep] = useState<number | null>(null);
```

### Equivalente en Vue
Esto es muy parecido a:

```ts
const localStep = ref<number | null>(null);
```

En Vue lees/escribes con `localStep.value`.
En React:

- `localStep` = valor actual (solo lectura)
- `setLocalStep(...)` = función para actualizarlo

### ¿Por qué `[localStep, setLocalStep]`?
`useState(...)` devuelve un array con 2 posiciones:

1. el valor
2. la función para cambiarlo

React usa esta forma por convención:

```ts
const estado = useState(null);
const localStep = estado[0];
const setLocalStep = estado[1];
```

La versión corta es:

```ts
const [localStep, setLocalStep] = useState<number | null>(null);
```

Eso es destructuring de arrays.

### ¿Por qué `null`?
`null` significa: **no hay override local**.

- `null` => usa el paso que calculó el backend (`serverStep`)
- `2`, `2.5`, `1`, etc. => el usuario navegó localmente con “Back”, entonces mostramos ese paso temporalmente

## 3) El paso que realmente se muestra

```tsx
const step = localStep ?? serverStep;
```

`??` es “nullish coalescing”:

- si `localStep` NO es `null` ni `undefined`, usa `localStep`
- si `localStep` es `null`, usa `serverStep`

Equivalente mental:

```ts
const step = localStep !== null ? localStep : serverStep;
```

Esto permite:

- mostrar el paso real del servidor por defecto
- permitir “Back” en cliente sin pedir nada al servidor

## 4) `useEffect`: limpiar el override cuando hay una respuesta exitosa de Inertia

```tsx
useEffect(() => {
    return router.on('success', () => setLocalStep(null));
}, []);
```

### Equivalente mental en Vue
No es un `watch` de una variable normal; se parece más a “registrar un listener al montar y limpiarlo al desmontar”.

En Vue sería algo como:

```ts
onMounted(() => {
  const off = router.on('success', () => { localStep.value = null; });
  onUnmounted(off);
});
```

### ¿Qué hace?
- Escucha eventos `success` de Inertia.
- Cuando una navegación/form submit termina bien (por ejemplo, después de `Send` + redirect), ejecuta `setLocalStep(null)`.
- Al poner `null`, el componente vuelve a usar `serverStep` (el paso recalculado por el backend).

### ¿Por qué era necesario?
Cuando hacías Back, cambiábamos solo estado local (`localStep = 1`).
Luego al guardar, el backend podía devolver el mismo número de paso que ya tenía antes (ej. seguía siendo `3.0`).
Si no limpiamos el override local, la UI se quedaba en el paso local anterior.

Con `router.on('success')` forzamos: “si hubo respuesta exitosa, confía en el paso del servidor”.

## 5) `backStep`: navegación local (como en Vue)

```tsx
function backStep(value: number) {
    if (value === 2 && contactGeneral?.type === 'person') {
        setLocalStep(2.5);
        return;
    }

    if (value === 2 && contactGeneral?.type === 'company') {
        setLocalStep(2);
        return;
    }

    setLocalStep(value);
}
```

Esto replica la lógica del Vue original:

- si piden volver al “paso 2”, hay que decidir si es `2` (company) o `2.5` (person) según `contactGeneral.type`
- para otros casos, usa el valor recibido

No hace petición al servidor; solo cambia estado local.

## 6) Renderizado (JSX vs template Vue)

En Vue usabas `v-if`.
En React se usan condiciones JavaScript dentro del JSX:

```tsx
{step === 1 && <GeneralForm contactGeneral={contactGeneral} />}

{contactGeneral && step === 2 && (
  <CompanyForm ... />
)}
```

- `condicion && <Componente />` = “si la condición es true, renderiza”
- `? :` también se usa para if/else

## 7) Resumen rápido (Vue -> React)

- `defineProps` -> parámetro de función (`Props`)
- `ref()` -> `useState()`
- `localStep.value = 2` -> `setLocalStep(2)`
- `watch`/lifecycle manual de eventos -> `useEffect` + listener cleanup
- `computed` simple -> variable normal (`const step = localStep ?? serverStep`)
- `$page.props.step` local mutable (en tu Vue) -> override local explícito + reset en `success`

## 8) Flujo completo en este componente

1. Backend renderiza `Contact/General/Step` con `step` calculado (ej. 3).
2. React muestra `serverStep` (porque `localStep` es `null`).
3. Usuario pulsa “Back”: `localStep` cambia (ej. 2) y la UI cambia sin ir al servidor.
4. Usuario pulsa “Send”: formulario hace POST/PUT, backend guarda y redirige al edit.
5. Inertia recibe respuesta exitosa, dispara `success`.
6. El efecto ejecuta `setLocalStep(null)`.
7. La UI vuelve a mostrar el `serverStep` nuevo que calculó el backend.
