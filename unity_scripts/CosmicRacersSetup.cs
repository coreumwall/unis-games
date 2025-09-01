using UnityEngine;
using UnityEngine.InputSystem;
using System.Collections;
using System.Collections.Generic;

namespace CosmicRacers
{
    /// <summary>
    /// Main kart controller for Cosmic Racers
    /// Handles physics-based movement, input, and racing mechanics
    /// </summary>
    [RequireComponent(typeof(Rigidbody))]
    public class KartController : MonoBehaviour
    {
        [Header("Kart Settings")]
        [SerializeField] private float maxSpeed = 25f;
        [SerializeField] private float acceleration = 8f;
        [SerializeField] private float turnSpeed = 100f;
        [SerializeField] private float gravity = 10f;
        [SerializeField] private float drift = 0.95f;
        
        [Header("Wheels")]
        [SerializeField] private Transform[] wheels;
        [SerializeField] private float wheelRotationSpeed = 300f;
        
        [Header("Effects")]
        [SerializeField] private ParticleSystem boostParticles;
        [SerializeField] private TrailRenderer[] skidMarks;
        [SerializeField] private AudioSource engineSound;
        
        private Rigidbody rb;
        private float currentSpeed;
        private float currentTurnSpeed;
        private float horizontalInput;
        private float verticalInput;
        private bool isGrounded;
        private bool isBoosting;
        
        [Header("Power-ups")]
        public enum PowerUpType { None, Boost, Shield, Missile }
        public PowerUpType currentPowerUp = PowerUpType.None;
        
        void Start()
        {
            rb = GetComponent<Rigidbody>();
            rb.centerOfMass = new Vector3(0, -0.5f, 0);
        }
        
        void Update()
        {
            // Get input
            horizontalInput = Input.GetAxis("Horizontal");
            verticalInput = Input.GetAxis("Vertical");
            
            // Use power-up
            if (Input.GetKeyDown(KeyCode.Space) && currentPowerUp != PowerUpType.None)
            {
                UsePowerUp();
            }
            
            // Rotate wheels
            if (wheels != null)
            {
                foreach (var wheel in wheels)
                {
                    if (wheel != null)
                    {
                        wheel.Rotate(currentSpeed * wheelRotationSpeed * Time.deltaTime, 0, 0);
                    }
                }
            }
            
            // Update engine sound
            if (engineSound != null)
            {
                engineSound.pitch = 0.5f + (currentSpeed / maxSpeed) * 1.5f;
            }
        }
        
        void FixedUpdate()
        {
            // Check if grounded
            isGrounded = Physics.Raycast(transform.position, Vector3.down, 1f);
            
            if (isGrounded)
            {
                // Acceleration/Deceleration
                currentSpeed = Mathf.Lerp(currentSpeed, maxSpeed * verticalInput, 
                    acceleration * Time.fixedDeltaTime);
                
                // Turning
                if (Mathf.Abs(currentSpeed) > 0.1f)
                {
                    currentTurnSpeed = horizontalInput * turnSpeed * 
                        (currentSpeed > 0 ? 1 : -1);
                    transform.Rotate(0, currentTurnSpeed * Time.fixedDeltaTime, 0);
                }
                
                // Apply movement
                rb.velocity = transform.forward * currentSpeed;
                
                // Apply drift
                rb.velocity = Vector3.Lerp(rb.velocity, 
                    transform.forward * currentSpeed, drift * Time.fixedDeltaTime);
            }
            else
            {
                // Apply gravity when airborne
                rb.AddForce(Vector3.down * gravity);
            }
            
            // Handle boost
            if (isBoosting)
            {
                rb.AddForce(transform.forward * 50f, ForceMode.Acceleration);
            }
        }
        
        void UsePowerUp()
        {
            switch (currentPowerUp)
            {
                case PowerUpType.Boost:
                    StartCoroutine(BoostCoroutine());
                    break;
                case PowerUpType.Shield:
                    // Implement shield logic
                    Debug.Log("Shield activated!");
                    break;
                case PowerUpType.Missile:
                    // Implement missile logic
                    Debug.Log("Missile fired!");
                    break;
            }
            currentPowerUp = PowerUpType.None;
        }
        
        IEnumerator BoostCoroutine()
        {
            isBoosting = true;
            if (boostParticles != null) boostParticles.Play();
            
            yield return new WaitForSeconds(2f);
            
            isBoosting = false;
            if (boostParticles != null) boostParticles.Stop();
        }
        
        void OnTriggerEnter(Collider other)
        {
            if (other.CompareTag("PowerUp"))
            {
                PowerUp powerUp = other.GetComponent<PowerUp>();
                if (powerUp != null)
                {
                    currentPowerUp = powerUp.type;
                    Destroy(other.gameObject);
                }
            }
            
            if (other.CompareTag("Checkpoint"))
            {
                // Handle checkpoint logic
                Debug.Log("Checkpoint passed!");
            }
        }
    }
    
    /// <summary>
    /// Power-up collectible
    /// </summary>
    public class PowerUp : MonoBehaviour
    {
        public KartController.PowerUpType type;
        public float rotationSpeed = 50f;
        
        void Update()
        {
            transform.Rotate(0, rotationSpeed * Time.deltaTime, 0);
        }
    }
    
    /// <summary>
    /// Race manager to handle race logic
    /// </summary>
    public class RaceManager : MonoBehaviour
    {
        [Header("Race Settings")]
        [SerializeField] private int totalLaps = 3;
        [SerializeField] private Transform[] checkpoints;
        [SerializeField] private Transform[] startingPositions;
        
        [Header("UI")]
        [SerializeField] private UnityEngine.UI.Text lapText;
        [SerializeField] private UnityEngine.UI.Text positionText;
        [SerializeField] private UnityEngine.UI.Text countdownText;
        
        private Dictionary<GameObject, RacerData> racers = new Dictionary<GameObject, RacerData>();
        private bool raceStarted = false;
        private float raceTime = 0f;
        
        public class RacerData
        {
            public int currentLap = 1;
            public int currentCheckpoint = 0;
            public int position = 1;
            public float distanceToNext = 0f;
        }
        
        void Start()
        {
            StartCoroutine(StartRaceCountdown());
        }
        
        void Update()
        {
            if (raceStarted)
            {
                raceTime += Time.deltaTime;
                UpdateRacerPositions();
                UpdateUI();
            }
        }
        
        IEnumerator StartRaceCountdown()
        {
            countdownText.gameObject.SetActive(true);
            
            for (int i = 3; i > 0; i--)
            {
                countdownText.text = i.ToString();
                yield return new WaitForSeconds(1f);
            }
            
            countdownText.text = "GO!";
            raceStarted = true;
            
            yield return new WaitForSeconds(1f);
            countdownText.gameObject.SetActive(false);
        }
        
        void UpdateRacerPositions()
        {
            // Sort racers by progress
            List<GameObject> sortedRacers = new List<GameObject>(racers.Keys);
            sortedRacers.Sort((a, b) => {
                RacerData dataA = racers[a];
                RacerData dataB = racers[b];
                
                // Compare by lap first
                if (dataA.currentLap != dataB.currentLap)
                    return dataB.currentLap.CompareTo(dataA.currentLap);
                
                // Then by checkpoint
                if (dataA.currentCheckpoint != dataB.currentCheckpoint)
                    return dataB.currentCheckpoint.CompareTo(dataA.currentCheckpoint);
                
                // Then by distance to next checkpoint
                return dataA.distanceToNext.CompareTo(dataB.distanceToNext);
            });
            
            // Update positions
            for (int i = 0; i < sortedRacers.Count; i++)
            {
                racers[sortedRacers[i]].position = i + 1;
            }
        }
        
        void UpdateUI()
        {
            if (racers.Count > 0)
            {
                // Assuming the player is the first racer
                GameObject player = new List<GameObject>(racers.Keys)[0];
                RacerData playerData = racers[player];
                
                if (lapText != null)
                    lapText.text = $"Lap: {playerData.currentLap}/{totalLaps}";
                
                if (positionText != null)
                    positionText.text = $"Position: {playerData.position}/{racers.Count}";
            }
        }
        
        public void RegisterRacer(GameObject racer)
        {
            if (!racers.ContainsKey(racer))
            {
                racers.Add(racer, new RacerData());
            }
        }
        
        public void OnCheckpointPassed(GameObject racer, int checkpointIndex)
        {
            if (racers.ContainsKey(racer))
            {
                RacerData data = racers[racer];
                
                // Check if this is the next checkpoint in sequence
                if (checkpointIndex == (data.currentCheckpoint + 1) % checkpoints.Length)
                {
                    data.currentCheckpoint = checkpointIndex;
                    
                    // Check for lap completion
                    if (checkpointIndex == 0 && data.currentCheckpoint > 0)
                    {
                        data.currentLap++;
                        
                        if (data.currentLap > totalLaps)
                        {
                            // Race finished for this racer
                            OnRaceFinished(racer);
                        }
                    }
                }
            }
        }
        
        void OnRaceFinished(GameObject racer)
        {
            Debug.Log($"{racer.name} finished the race! Time: {raceTime:F2}");
            // Handle race completion
        }
    }
}