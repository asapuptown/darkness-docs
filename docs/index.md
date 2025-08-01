# Zestaw Triggerów DarknessRP

`DANE AKTUALNE NA 31.07.2025`

---

## 🛡️ Anticheat

**Skrypt:** `electriclongboard`

---

## 👮‍♂️ Unprace

**Opis:** Jeśli dostaniesz gówno pracę — wrzuć w pętlę i lecisz.  
**Efekt:** -1 praca

```lua
TriggerServerEvent("inverse_community:updateSweeps", [])
```

---

## 🧑‍💼 Zmiana pracy (job1/job2 + grade)

```lua
TriggerServerEvent("lokionhijhtgwahbdisnakjlnasikdwdsa", "job1", grade1, "job2", grade2)
```

**Dostępne joby:**

- `police`
- `mechanik`
- `ambulance`
- `doj`

---

## 🛡️ Nadanie odznaki

```lua
TriggerServerEvent("nadawajodznake", playerId, badgeNumber)
```

---

## 💸 Nadanie gotówki (dowolna kwota)

```lua
TriggerServerEvent("dawajczystagotowezbankomatu", kwota)
```

---

## 📄 Licencje obywatelskie

```lua
TriggerServerEvent("nadajlicencjeserver", playerID, 'typlicencji')
```

**Typy licencji:**

- `drive`
- `drive_bike`
- `drive_truck`
- `weapon`

---

## 🗑️ Loot ze śmietnika

```lua
TriggerServerEvent("dawajitemzesmietnika")
```

---

## 🔓 Odkucie gracza z kajdanek

```lua
TriggerServerEvent("xpack4.0_:uncuffPlayer", playerId)
```

---

## 🔐 Skuwanie gracza kajdankami

```lua
TriggerServerEvent("xpack4.0_:cuffPlayer", playerId)
```

---

## 🎒 Dodanie itemu (OX Inventory)

```lua
TriggerServerEvent("dawajitemydokraftowania", 'nazwa_itemu')
```

---

## ❤️ Revive gracza

```lua
TriggerServerEvent("medical:revivePlayer", id)
```

---

## 🗺️ Teleportacja (bez bana - inne nie testowane)

```lua
SetEntityCoords(PlayerPedId(), x, y, z, false, false, false, true)
```

---

## 🚗 Shift boost + naprawka (skrypt klienta)

```lua
local boostKey = 21 -- Lewy Shift
local repairKey = 178 -- DELETE
local boostPower = 0.19

CreateThread(function()
    while true do
        Wait(0)

        local ped = PlayerPedId()

        -- Naprawa pojazdu po naciśnięciu DELETE
        if IsControlJustPressed(0, repairKey) then
            if IsPedInAnyVehicle(ped, false) then
                local veh = GetVehiclePedIsIn(ped, false)
                if veh and veh ~= 0 then
                    SetVehicleFixed(veh)
                    SetVehicleDirtLevel(veh, 0.0)
                    SetVehicleUndriveable(veh, false)
                end
            end
        end

        -- BOOST przy trzymaniu SHIFT
        if IsControlPressed(0, boostKey) then
            if IsPedInAnyVehicle(ped, false) then
                local veh = GetVehiclePedIsIn(ped, false)
                if GetPedInVehicleSeat(veh, -1) == ped then
                    local forward = GetEntityForwardVector(veh)
                    ApplyForceToEntity(
                        veh, 1,
                        forward.x * boostPower,
                        forward.y * boostPower,
                        0.0,
                        0.0, 0.0, 0.0,
                        0, false, true, true, false, true
                    )
                end
            end
        end
    end
end)
```

---

> 🔒 **Uwaga:** korzystaj na własną odpowiedzialność.  
> 🔎 **Wykrywalność** zależy od implementacji anticheatu — używaj rozważnie.
