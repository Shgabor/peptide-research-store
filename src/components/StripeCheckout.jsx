import { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Textarea } from '@/components/ui/textarea.jsx';
import { Alert, AlertDescription } from '@/components/ui/alert.jsx';
import { Separator } from '@/components/ui/separator.jsx';
import { CheckCircle, AlertTriangle, CreditCard, Lock, Truck } from 'lucide-react';

// Initialize Stripe with publishable key (demo key for development)
const stripePromise = loadStripe('pk_test_51234567890abcdef'); // Replace with your actual publishable key

const CheckoutForm = ({ cart, total, onSuccess, onError }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [customerInfo, setCustomerInfo] = useState({
    email: '',
    name: '',
    institution: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    phone: '',
    researchPurpose: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    if (!stripe || !elements) {
      setError('Stripe has not loaded yet. Please try again.');
      setIsLoading(false);
      return;
    }

    const cardElement = elements.getElement(CardElement);

    // Validate required fields
    const requiredFields = ['email', 'name', 'institution', 'address', 'city', 'state', 'zipCode', 'phone', 'researchPurpose'];
    const missingFields = requiredFields.filter(field => !customerInfo[field]);
    
    if (missingFields.length > 0) {
      setError(`Please fill in all required fields: ${missingFields.join(', ')}`);
      setIsLoading(false);
      return;
    }

    try {
      // In a real implementation, you would create a payment intent on your backend
      // For demo purposes, we'll simulate the payment process
      
      // Create payment method
      const { error: paymentError, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
          name: customerInfo.name,
          email: customerInfo.email,
          phone: customerInfo.phone,
          address: {
            line1: customerInfo.address,
            city: customerInfo.city,
            state: customerInfo.state,
            postal_code: customerInfo.zipCode,
            country: 'US',
          },
        },
      });

      if (paymentError) {
        setError(paymentError.message);
        setIsLoading(false);
        return;
      }

      // Simulate successful payment for demo
      // In production, you would confirm the payment intent here
      setTimeout(() => {
        const orderData = {
          paymentMethodId: paymentMethod.id,
          customerInfo,
          cart,
          total,
          orderId: `ORD-${Date.now()}`,
          timestamp: new Date().toISOString()
        };
        
        onSuccess(orderData);
        setIsLoading(false);
      }, 2000);

    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      setIsLoading(false);
    }
  };

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Customer Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CreditCard className="w-5 h-5 mr-2" />
            Customer Information
          </CardTitle>
          <CardDescription>
            Required for research peptide orders and compliance verification
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={customerInfo.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                name="name"
                type="text"
                value={customerInfo.name}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="institution">Institution/Organization *</Label>
              <Input
                id="institution"
                name="institution"
                type="text"
                value={customerInfo.institution}
                onChange={handleInputChange}
                placeholder="University, Research Lab, etc."
                required
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={customerInfo.phone}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="researchPurpose">Research Purpose *</Label>
            <Textarea
              id="researchPurpose"
              name="researchPurpose"
              value={customerInfo.researchPurpose}
              onChange={handleInputChange}
              placeholder="Brief description of your research application..."
              rows={3}
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Shipping Address */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Truck className="w-5 h-5 mr-2" />
            Shipping Address
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="address">Street Address *</Label>
            <Input
              id="address"
              name="address"
              type="text"
              value={customerInfo.address}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                name="city"
                type="text"
                value={customerInfo.city}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="state">State *</Label>
              <Input
                id="state"
                name="state"
                type="text"
                value={customerInfo.state}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="zipCode">ZIP Code *</Label>
              <Input
                id="zipCode"
                name="zipCode"
                type="text"
                value={customerInfo.zipCode}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Lock className="w-5 h-5 mr-2" />
            Payment Information
          </CardTitle>
          <CardDescription>
            Your payment information is secure and encrypted
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Card Details</Label>
            <div className="mt-2 p-3 border border-gray-300 rounded-md">
              <CardElement options={cardElementOptions} />
            </div>
          </div>

          <Alert>
            <Lock className="h-4 w-4" />
            <AlertDescription>
              Your payment is secured by 256-bit SSL encryption. We never store your card details.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      {/* Order Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <span className="text-sm">
                  {item.name} ({item.size}) × {item.quantity}
                </span>
                <span className="text-sm font-medium">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
            
            <Separator />
            
            <div className="flex justify-between items-center">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span>Shipping:</span>
              <span>{total >= 200 ? 'FREE' : '$15.00'}</span>
            </div>
            
            <Separator />
            
            <div className="flex justify-between items-center font-bold text-lg">
              <span>Total:</span>
              <span>${(total + (total >= 200 ? 0 : 15)).toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Research Use Agreement */}
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          <strong>Research Use Agreement:</strong> By placing this order, you confirm that you are a qualified researcher and will use these products solely for legitimate scientific research in appropriate laboratory facilities. These products are not for human consumption or therapeutic use.
        </AlertDescription>
      </Alert>

      {/* Error Display */}
      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={!stripe || isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-3"
        size="lg"
      >
        {isLoading ? (
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Processing Payment...
          </div>
        ) : (
          `Complete Order - $${(total + (total >= 200 ? 0 : 15)).toFixed(2)}`
        )}
      </Button>

      <div className="text-center text-sm text-gray-500">
        <p>Secure checkout powered by Stripe</p>
      </div>
    </form>
  );
};

const StripeCheckout = ({ cart, total, onSuccess, onError, onCancel }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Secure Checkout</h2>
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          </div>
          
          <Elements stripe={stripePromise}>
            <CheckoutForm
              cart={cart}
              total={total}
              onSuccess={onSuccess}
              onError={onError}
            />
          </Elements>
        </div>
      </div>
    </div>
  );
};

export default StripeCheckout;

